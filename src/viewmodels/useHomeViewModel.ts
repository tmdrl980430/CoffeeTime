import { useState } from 'react';
import { DrinkType } from '../types';

export function useHomeViewModel(onJoin: (drink: DrinkType, roomCode: string, nickname: string) => void) {
  const [nickname, setNickname] = useState('');
  const [selectedDrink, setSelectedDrink] = useState<DrinkType>('🧊 아아');
  const [roomCode, setRoomCode] = useState('');

  const handleCreateRoom = () => {
    if (!nickname) {
      alert('닉네임을 입력해주세요!');
      return;
    }
    // 새 방 생성 시 코드를 비워서 전달하면 AppViewModel에서 자동 생성함
    onJoin(selectedDrink, '', nickname);
  };

  const handleJoinRoom = () => {
    if (!nickname || !roomCode) {
      alert('닉네임과 참여 코드를 입력해주세요!');
      return;
    }
    onJoin(selectedDrink, roomCode, nickname);
  };

  return {
    nickname,
    setNickname,
    selectedDrink,
    setSelectedDrink,
    roomCode,
    setRoomCode,
    handleCreateRoom,
    handleJoinRoom
  };
}
