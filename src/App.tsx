import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HomeScreen from './components/HomeScreen';
import ChatScreen from './components/ChatScreen';
import CoffeeAnimation from './components/CoffeeAnimation';
import { useAppViewModel } from './viewmodels/useAppViewModel';

function App() {
  const { appMode, loadingDrink, currentRoomCode, currentNickname, joinRoom, leaveRoom } = useAppViewModel();

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-amber-50 flex justify-center">
      <div className="w-full max-w-md h-screen relative bg-white shadow-xl overflow-hidden">
        <AnimatePresence mode="wait">
          {appMode === 'home' && (
            <HomeScreen 
              key="home"
              onJoin={(drink, roomCode, nickname) => joinRoom(drink, roomCode, nickname)} 
            />
          )}
          
          {appMode === 'loading' && (
            <CoffeeAnimation 
              key="loading"
              drink={loadingDrink} 
            />
          )}

          {appMode === 'chat' && (
            <ChatScreen 
              key="chat"
              initialDrink={loadingDrink}
              roomCode={currentRoomCode}
              nickname={currentNickname}
              onClose={leaveRoom} 
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
