import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import { GoogleGenAI } from "@google/genai";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("dating_app.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    age INTEGER NOT NULL,
    bio TEXT,
    gender TEXT,
    preference TEXT,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS swipes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    swiper_id TEXT NOT NULL,
    swiped_id TEXT NOT NULL,
    direction TEXT CHECK(direction IN ('left', 'right')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(swiper_id) REFERENCES users(id),
    FOREIGN KEY(swiped_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user1_id TEXT NOT NULL,
    user2_id TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user1_id) REFERENCES users(id),
    FOREIGN KEY(user2_id) REFERENCES users(id)
  );
`);

// Seed data if empty
const userCount = db.prepare("SELECT count(*) as count FROM users").get() as { count: number };
if (userCount.count === 0) {
  const insertUser = db.prepare("INSERT INTO users (id, name, age, bio, gender, preference, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)");
  
  const seedUsers = [
    ["1", "Current User", 25, "I love coding and hiking!", "non-binary", "all", "https://api.dicebear.com/7.x/avataaars/svg?seed=currentUser"],
    ["2", "Luna", 22, "Star gazer and night owl. Looking for someone to explore the universe with.", "female", "all", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"],
    ["3", "Atlas", 28, "Weightlifter and bookworm. Strong body, stronger mind.", "male", "all", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"],
    ["4", "Sage", 24, "Vegan chef and nature lover. Peace and harmony is my vibe.", "female", "all", "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400"],
    ["5", "Zephyr", 26, "Paraglider and adventurer. Life is better in the clouds.", "male", "all", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"],
  ];

  for (const user of seedUsers) {
    insertUser.run(...user);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;
  
  app.use(express.json());

  const ai = process.env.GEMINI_API_KEY ? new GoogleGenAI({ 
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
  }) : null;

  // API Routes
  const getCurrentUserId = (req: express.Request) => {
    return req.headers['x-user-id'] as string || "1";
  };

  const getPhotos = (user: any) => {
    const seed = encodeURIComponent(user.name);
    return [
      user.image_url,
      `https://picsum.photos/seed/${seed}1/400/600`,
      `https://picsum.photos/seed/${seed}2/400/600`
    ];
  };

  app.post("/api/login", (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });
    
    let user = db.prepare("SELECT * FROM users WHERE name = ? COLLATE NOCASE").get(name) as any;
    if (!user) {
      const id = Date.now().toString();
      const image_url = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`;
      db.prepare("INSERT INTO users (id, name, age, bio, gender, preference, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)")
        .run(id, name, 25, "I love meeting new people!", "unspecified", "all", image_url);
      user = db.prepare("SELECT * FROM users WHERE id = ?").get(id) as any;
    }
    res.json({ ...user, photos: getPhotos(user) });
  });

  app.get("/api/me", (req, res) => {
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(getCurrentUserId(req)) as any;
    res.json({ ...user, photos: getPhotos(user) });
  });

  app.get("/api/feed", (req, res) => {
    const userId = getCurrentUserId(req);
    // Show users that this user hasn't swiped on yet
    const query = `
      SELECT * FROM users 
      WHERE id != ? 
      AND id NOT IN (SELECT swiped_id FROM swipes WHERE swiper_id = ?)
      LIMIT 100
    `;
    const feed = db.prepare(query).all(userId, userId) as any[];
    res.json(feed.map(u => ({ ...u, photos: getPhotos(u) })));
  });

  app.post("/api/swipe", (req, res) => {
    const userId = getCurrentUserId(req);
    const { swiped_id, direction } = req.body;
    
    // Record swipe
    db.prepare("INSERT INTO swipes (swiper_id, swiped_id, direction) VALUES (?, ?, ?)")
      .run(userId, swiped_id, direction);

    // If swipe is right, check for match
    if (direction === "right") {
      try {
        db.prepare("INSERT INTO matches (user1_id, user2_id) VALUES (?, ?)")
          .run(userId, swiped_id);
      } catch (e) {}
      
      const matchedUser = db.prepare("SELECT * FROM users WHERE id = ?").get(swiped_id);
      return res.json({ matched: true, user: matchedUser });
    }

    res.json({ matched: false });
  });

  app.get("/api/matches", (req, res) => {
    const userId = getCurrentUserId(req);
    const query = `
      SELECT u.* FROM users u
      JOIN matches m ON (m.user1_id = u.id OR m.user2_id = u.id)
      WHERE u.id != ? AND (m.user1_id = ? OR m.user2_id = ?)
    `;
    const matches = db.prepare(query).all(userId, userId, userId);
    res.json(matches);
  });

  app.post("/api/generate-bio", async (req, res) => {
    if (!ai) return res.status(500).json({ error: "Gemini API key not configured" });

    const { traits } = req.body;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a witty, engaging dating app bio for someone with these traits: ${traits.join(", ")}. Keep it under 200 characters.`,
        config: { temperature: 0.8 }
      });
      res.json({ bio: response.text });
    } catch (error) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: "Failed to generate bio" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SoulSwipe running on http://localhost:${PORT}`);
  });
}

startServer();
