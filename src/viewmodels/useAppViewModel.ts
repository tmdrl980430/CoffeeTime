import { useState } from 'react';
import { DrinkType } from '../types';

type AppMode = 'home' | 'loading' | 'chat';

export function useAppViewModel() {
  const [appMode, setAppMode] = useState<AppMode>('home');
  const [loadingDrink, setLoadingDrink] = useState<DrinkType>('☕ 뜨아');
  const [currentRoomCode, setCurrentRoomCode] = useState('');
  const [currentNickname, setCurrentNickname] = useState('');

  const joinRoom = (drink: DrinkType, roomCode: string, nickname: string) => {
    setLoadingDrink(drink);
    setCurrentRoomCode(roomCode || Math.random().toString(36).substring(2, 8).toUpperCase());
    setCurrentNickname(nickname);
    setAppMode('loading');
    
    setTimeout(() => {
      setAppMode('chat');
    }, 2500);
  };

  const leaveRoom = () => setAppMode('home');

  return {
    appMode,
    loadingDrink,
    currentRoomCode,
    currentNickname,
    joinRoom,
    leaveRoom,
  };
}
