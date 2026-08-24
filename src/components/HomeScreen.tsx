import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, LogIn } from 'lucide-react';
import { useHomeViewModel } from '../viewmodels/useHomeViewModel';
import { DrinkType } from '../types';

const DRINKS: DrinkType[] = ['🧊 아아', '☕ 뜨아', '🥛 라떼', '🍵 녹차', '🧋 밀크티'];

// onJoin 함수의 인자 타입을 3개로 명확히 일치시킵니다.
interface HomeScreenProps {
  onJoin: (drink: DrinkType, roomCode: string, nickname: string) => void;
}

export default function HomeScreen({ onJoin }: HomeScreenProps) {
  const { 
    nickname, setNickname, 
    selectedDrink, setSelectedDrink, 
    roomCode, setRoomCode, 
    handleCreateRoom, handleJoinRoom 
  } = useHomeViewModel(onJoin);

  return (
    <motion.div 
      className="flex flex-col items-center justify-center h-full p-6 bg-amber-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="mb-10 text-center">
        <div className="bg-amber-100 p-4 rounded-full inline-block mb-4">
          <Coffee size={48} className="text-amber-800" />
        </div>
        <h1 className="text-3xl font-bold text-amber-900 mb-2">Coffee Time</h1>
        <p className="text-amber-700/80 text-sm">팀원들과 귀엽고 소소한 티타임</p>
      </div>

      <div className="w-full space-y-6 bg-white p-6 rounded-2xl shadow-sm border border-amber-100">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-amber-900 mb-1">닉네임</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 bg-amber-50 rounded-xl outline-none focus:ring-2 focus:ring-amber-400 transition-shadow"
              placeholder="사용할 이름을 입력하세요"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-amber-900 mb-1">어떤 음료를 마실까요?</label>
            <div className="flex flex-wrap gap-2">
              {DRINKS.map(drink => (
                <button
                  key={drink}
                  onClick={() => setSelectedDrink(drink)}
                  className={`px-3 py-2 rounded-full text-sm transition-colors ${
                    selectedDrink === drink 
                    ? 'bg-amber-800 text-white' 
                    : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                  }`}
                >
                  {drink}
                </button>
              ))}
            </div>
          </div>
        </div>

        <hr className="border-amber-100" />

        <button 
          onClick={handleCreateRoom}
          className="w-full bg-amber-800 hover:bg-amber-900 text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
        >
          <Coffee size={20} />
          새 티타임 열기
        </button>

        <div className="pt-2">
          <label className="block text-sm font-medium text-amber-900 mb-1">참여 코드</label>
          <div className="flex gap-2">
            <input 
              type="text" 
              className="flex-1 px-4 py-3 bg-amber-50 rounded-xl outline-none focus:ring-2 focus:ring-amber-400"
              placeholder="코드를 입력하세요"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
            />
            <button 
              onClick={handleJoinRoom}
              className="px-6 bg-amber-200 hover:bg-amber-300 text-amber-900 font-semibold rounded-xl transition-colors flex items-center justify-center"
            >
              <LogIn size={20} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
