import Database from "better-sqlite3";

const db = new Database("dating_app.db");

const users = [
  { name: 'Aurora', age: 24, bio: 'Coffee enthusiast and sunrise chaser.', gender: 'female', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400' },
  { name: 'Caleb', age: 29, bio: 'Dog dad, loves hiking up the mountains.', gender: 'male', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400' },
  { name: 'Sofia', age: 23, bio: 'Art student. Let me paint your portrait.', gender: 'female', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400' },
  { name: 'Julian', age: 27, bio: 'Software dev by day, gamer by night.', gender: 'male', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400' },
  { name: 'Maya', age: 25, bio: 'Music lover and concert goer.', gender: 'female', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400' },
  { name: 'Liam', age: 26, bio: 'Chef. Let me cook for you!', gender: 'male', image: 'https://images.unsplash.com/photo-1488161628813-04466f872507?w=400' },
  { name: 'Chloe', age: 22, bio: 'Fashion, photography, and late night drives.', gender: 'female', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400' },
  { name: 'Ethan', age: 28, bio: 'Sailing over the weekends.', gender: 'male', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400' },
  { name: 'Zoe', age: 26, bio: 'Yoga instructor looking for inner peace.', gender: 'female', image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400' },
  { name: 'Noah', age: 24, bio: 'Local barista, I make the best latte art.', gender: 'male', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400' },
  { name: 'Elara', age: 21, bio: 'Poetry and rainy days.', gender: 'female', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400' },
  { name: 'Marcus', age: 30, bio: 'Fitness coach. I can help you reach your goals.', gender: 'male', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400' },
  { name: 'Isabella', age: 27, bio: 'Traveling the world one country at a time.', gender: 'female', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' },
  { name: 'Leo', age: 25, bio: 'Skater boy.', gender: 'male', image: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=400' },
  { name: 'Amelia', age: 24, bio: 'Plant mom looking for a plant dad.', gender: 'female', image: 'https://images.unsplash.com/photo-1517365830460-955ce3ccd263?w=400' },
];

const insert = db.prepare("INSERT INTO users (id, name, age, bio, gender, preference, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)");

for (let i = 0; i < users.length; i++) {
  const u = users[i];
  const id = Date.now().toString() + i;
  insert.run(id, u.name, u.age, u.bio, u.gender, 'all', u.image);
}

console.log("Seeded", users.length, "users.");
