import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Share2, LogOut, Heart } from 'lucide-react';
import { useChatViewModel } from '../viewmodels/useChatViewModel';
import { DrinkType } from '../types';

interface ChatScreenProps {
  initialDrink: DrinkType;
  roomCode: string;
  nickname: string;
  onClose: () => void;
}

const DRINKS: DrinkType[] = ['🧊 아아', '☕ 뜨아', '🥛 라떼', '🍵 녹차', '🧋 밀크티'];

export default function ChatScreen({ initialDrink, roomCode, nickname, onClose }: ChatScreenProps) {
  const { 
    me, 
    messages, 
    inputText, 
    setInputText, 
    handleSendMessage, 
    handleCopyInvite, 
    updateDrink,
    handleReaction,
  } = useChatViewModel(initialDrink, roomCode, nickname);

  return (
    <motion.div 
      className="flex flex-col h-full bg-amber-50 relative overflow-hidden"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
    >
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-amber-100 p-4 flex justify-between items-center z-50">
        <div className="flex items-center gap-2">
          <button onClick={onClose} className="p-2 hover:bg-amber-50 rounded-full text-amber-900 transition-colors">
            <LogOut size={20} />
          </button>
          <div>
            <h2 className="font-bold text-amber-900 leading-tight">오후의 티타임 ☕</h2>
            <p className="text-xs text-amber-600">Code: {roomCode}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <select 
            className="bg-amber-100 text-amber-900 text-sm py-1.5 px-3 rounded-full outline-none cursor-pointer appearance-none font-medium border border-amber-200"
            value={me.currentDrink}
            onChange={(e) => updateDrink(e.target.value as DrinkType)}
          >
            {DRINKS.map(drink => (
              <option key={drink} value={drink}>
                {drink}
              </option>
            ))}
          </select>
          <button 
            onClick={handleCopyInvite}
            className="p-2 hover:bg-amber-50 rounded-full text-amber-900 transition-colors"
          >
            <Share2 size={20} />
          </button>
        </div>
      </header>

      {/* Ephemeral Message Area */}
      <main className="flex-1 relative w-full h-full p-4 pointer-events-none">
        <AnimatePresence>
          {messages.map((msg) => {
            const isMe = msg.senderId === me.id;
            
            // 리액션(이모지) 일 경우 더 크게, 일반 텍스트일 경우 일반 말풍선
            if (msg.isReaction) {
              return (
                <motion.div
                  key={msg.id}
                  className="absolute z-10 flex flex-col items-center"
                  style={{ left: `${msg.randomX}%`, top: `${msg.randomY}%` }}
                  initial={{ opacity: 0, scale: 0.2, y: 50 }}
                  animate={{ opacity: 1, scale: 1.5, y: -20 }}
                  exit={{ opacity: 0, scale: 2, y: -50 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <div className="text-4xl drop-shadow-lg">{msg.drinkType.split(' ')[0]}</div>
                  <div className="text-[10px] font-bold text-amber-900 mt-1 bg-white/70 px-2 py-0.5 rounded-full backdrop-blur-sm">
                    {msg.nickname}
                  </div>
                </motion.div>
              );
            }

            return (
              <motion.div 
                key={msg.id}
                className="absolute z-20 flex flex-col max-w-[200px]"
                style={{ 
                  left: isMe ? 'auto' : `${msg.randomX}%`, 
                  right: isMe ? `${10 + (msg.randomX || 0) % 20}%` : 'auto',
                  top: `${msg.randomY}%` 
                }}
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className={`text-[11px] text-amber-800/80 mb-0.5 font-medium flex items-center gap-1 ${isMe ? 'justify-end' : 'justify-start'}`}>
                  {!isMe && <span>{msg.nickname}</span>}
                  <span>{msg.drinkType.split(' ')[0]}</span>
                </div>
                <div className={`px-4 py-2.5 rounded-2xl shadow-md text-sm backdrop-blur-sm ${
                  isMe 
                  ? 'bg-amber-800/90 text-white rounded-tr-sm' 
                  : 'bg-white/90 text-gray-800 rounded-tl-sm border border-amber-100'
                }`}>
                  {msg.text}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </main>

      {/* Input Form */}
      <footer className="bg-white p-3 md:p-4 border-t border-amber-100 z-50">
        <form onSubmit={handleSendMessage} className="flex items-center gap-2">
          <button 
            type="button"
            onClick={handleReaction}
            className="p-3 text-amber-600 bg-amber-50 hover:bg-amber-100 rounded-full transition-colors"
          >
            <Heart size={22} />
          </button>
          
          <div className="flex-1 bg-amber-50 rounded-full flex items-center px-4 py-2 focus-within:ring-2 focus-within:ring-amber-300 transition-shadow">
            <input 
              type="text"
              className="flex-1 bg-transparent outline-none text-sm py-1"
              placeholder="메시지를 입력하세요..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            disabled={!inputText.trim()}
            className="p-3 bg-amber-800 text-white rounded-full transition-colors disabled:opacity-50 disabled:bg-amber-300"
          >
            <Send size={20} className="ml-0.5" />
          </button>
        </form>
      </footer>
    </motion.div>
  );
}
