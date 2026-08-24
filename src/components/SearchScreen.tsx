import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Search, Mic, Camera } from 'lucide-react';
import { useSearchViewModel } from '../viewmodels/useSearchViewModel';

interface SearchScreenProps {
  onTriggerChat: () => void;
}

export default function SearchScreen({ onTriggerChat }: SearchScreenProps) {
  const { searchTerm, setSearchTerm, isFalling, handleSearchSubmit } = useSearchViewModel(onTriggerChat);

  const fallAnimation = {
    initial: { y: 0, rotate: 0, opacity: 1 },
    fall: { 
      y: 1000, 
      rotate: Math.random() * 90 - 45, 
      opacity: 0, 
      transition: { duration: 1, ease: 'easeIn' } 
    }
  };

  return (
    <motion.div 
      className="min-h-screen w-full flex flex-col items-center bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="w-full flex justify-end p-4 items-center space-x-4 text-sm">
        <a href="#" className="hover:underline">Gmail</a>
        <a href="#" className="hover:underline">이미지</a>
        <motion.div 
          className="p-2 cursor-pointer rounded-full hover:bg-gray-100"
          variants={fallAnimation}
          animate={isFalling ? 'fall' : 'initial'}
        >
          <Coffee size={20} className="text-gray-600" />
        </motion.div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl px-4 mt-[-100px]">
        <motion.h1 
          className="text-8xl font-bold mb-8 tracking-tighter"
          variants={fallAnimation}
          animate={isFalling ? 'fall' : 'initial'}
        >
          <span className="text-blue-500">G</span>
          <span className="text-red-500">o</span>
          <span className="text-yellow-500">o</span>
          <span className="text-blue-500">g</span>
          <span className="text-green-500">l</span>
          <span className="text-red-500">e</span>
        </motion.h1>

        <motion.form 
          onSubmit={handleSearchSubmit}
          className="w-full flex flex-col items-center"
          variants={fallAnimation}
          animate={isFalling ? 'fall' : 'initial'}
        >
          <div className="w-full flex items-center border border-gray-200 rounded-full px-5 py-3 shadow-sm hover:shadow-md focus-within:shadow-md transition-shadow">
            <Search className="text-gray-400 mr-3" size={20} />
            <input 
              type="text" 
              className="flex-1 outline-none text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
            />
            <Mic className="text-blue-500 mx-2" size={20} />
            <Camera className="text-gray-500" size={20} />
          </div>

          <div className="flex space-x-4 mt-8">
            <button type="submit" className="bg-gray-50 hover:border-gray-300 border border-transparent px-4 py-2 rounded text-sm text-gray-800">
              Google 검색
            </button>
            <button type="button" className="bg-gray-50 hover:border-gray-300 border border-transparent px-4 py-2 rounded text-sm text-gray-800">
              I'm Feeling Lucky
            </button>
          </div>
        </motion.form>
      </div>
    </motion.div>
  );
}
