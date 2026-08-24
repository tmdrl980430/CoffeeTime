export interface Message {
  id: string;
  text: string;
  senderId: string;
  drinkType: string;
  timestamp: number;
  isReaction?: boolean;
}

export interface User {
  id: string;
  nickname: string;
  currentDrink: string;
}

export interface Room {
  id: string;
  passcode: string;
}

export type DrinkType = '🧊 아아' | '☕ 뜨아' | '🥛 라떼' | '🍵 녹차' | '🧋 밀크티';
