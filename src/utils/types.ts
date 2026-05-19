export interface UserData {
  id: string;
  name: string;
  age: number;
  bio: string;
  image_url: string;
  gender: string;
  photos?: string[];
}

export interface FlyingHeartData {
  id: number;
  x: number;
}

export interface CardActionsProps {
  user: UserData;
  onSwipeLeft: (user: UserData) => void;
  onSwipeRight: (user: UserData) => void;
  onToggleInfo: () => void;
}

export interface FlyingHeartProps {
  heart: FlyingHeartData;
  key: number;
}
