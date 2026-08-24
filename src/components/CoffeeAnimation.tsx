import React from 'react';
import { motion } from 'framer-motion';
import { DrinkType } from '../types';

interface CoffeeAnimationProps {
  drink: DrinkType;
}

export default function CoffeeAnimation({ drink }: CoffeeAnimationProps) {
  // 음료 종류에 따라 배경색과 아이콘을 다르게 설정
  const bgColor = drink.includes('아아') ? 'bg-blue-50' : 
                  drink.includes('녹차') ? 'bg-green-50' : 
                  drink.includes('라떼') || drink.includes('밀크티') ? 'bg-amber-100' : 'bg-amber-50';

  return (
    <motion.div 
      className={`absolute inset-0 flex flex-col items-center justify-center ${bgColor} z-50`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="text-8xl drop-shadow-xl"
      >
        {drink.split(' ')[0]} {/* 이모지만 추출 */}
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-xl font-medium text-gray-700"
      >
        커피 내리는 중...
      </motion.p>
    </motion.div>
  );
}
