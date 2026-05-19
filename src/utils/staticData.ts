import { UserData } from "./types";

export const CURRENT_USER: UserData = {
  id: "me",
  name: "Alex",
  age: 26,
  bio: "Coffee enthusiast. Weekend hiker. Always planning the next trip.",
  image_url:
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400",
  gender: "male",
};

export const FEED_USERS: UserData[] = [
  {
    id: "1",
    name: "Sophia",
    age: 24,
    bio: "Plant mom, yoga instructor, sunset chaser.",
    image_url:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    gender: "female",
    photos: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
    ],
  },
  {
    id: "2",
    name: "James",
    age: 28,
    bio: "Chef by day, guitarist by night.",
    image_url:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    gender: "male",
    photos: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    ],
  },
  {
    id: "3",
    name: "Emma",
    age: 25,
    bio: "Digital nomad exploring the world one café at a time.",
    image_url:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400",
    gender: "female",
    photos: [
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
    ],
  },
  {
    id: "4",
    name: "Lucas",
    age: 27,
    bio: "Marathon runner. Book lover. Dog dad.",
    image_url:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    gender: "male",
    photos: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    ],
  },
  {
    id: "5",
    name: "Olivia",
    age: 23,
    bio: "Art director with a passion for minimalism.",
    image_url:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
    gender: "female",
    photos: [
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400",
    ],
  },
];

export const MATCHES: UserData[] = [
  FEED_USERS[0], // Sophia
  FEED_USERS[2], // Emma
];
