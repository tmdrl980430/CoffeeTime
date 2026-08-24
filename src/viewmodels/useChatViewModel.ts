import { useState, useEffect, useRef } from 'react';
import { ref, push, onChildAdded, query, orderByChild, startAt, off } from 'firebase/database';
import { db, isFirebaseConfigured } from '../firebase';
import { Message, User, DrinkType } from '../types';

export function useChatViewModel(initialDrink: DrinkType, roomCode: string, nickname: string) {
  const [me, setMe] = useState<User>({
    id: `user_${Math.random().toString(36).substr(2, 9)}`,
    nickname: nickname || '익명',
    currentDrink: initialDrink
  });

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  
  const joinTimeRef = useRef(Date.now());

  useEffect(() => {
    // Firebase가 설정되지 않은 로컬 모드일 경우 가짜 환영 메시지 띄우기
    if (!isFirebaseConfigured) {
      const mockMessage = {
        id: 'mock-1',
        text: 'Firebase 설정 전이라 혼자 테스트 중입니다 ☕',
        senderId: 'system',
        nickname: '시스템',
        drinkType: '☕',
        timestamp: Date.now(),
        randomX: 50,
        randomY: 20
      } as Message;
      
      setMessages([mockMessage]);
      setTimeout(() => setMessages([]), 5000);
      return;
    }

    if (!roomCode || !db) return;
    
    const messagesRef = ref(db, `rooms/${roomCode}/messages`);
    const messagesQuery = query(
      messagesRef, 
      orderByChild('timestamp'), 
      startAt(joinTimeRef.current)
    );

    const handleNewMessage = (snapshot: any) => {
      const data = snapshot.val();
      if (data) {
        const newMessage = { ...data, id: snapshot.key } as Message;
        
        setMessages(prev => [...prev, newMessage]);

        setTimeout(() => {
          setMessages(prev => prev.filter(msg => msg.id !== newMessage.id));
        }, 5000);
      }
    };

    onChildAdded(messagesQuery, handleNewMessage);

    return () => {
      off(messagesQuery, 'child_added', handleNewMessage);
    };
  }, [roomCode]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage = {
      text: inputText,
      senderId: me.id,
      nickname: me.nickname,
      drinkType: me.currentDrink,
      timestamp: Date.now(),
      randomX: Math.floor(Math.random() * 80),
      randomY: Math.floor(Math.random() * 60) + 10,
    };

    if (isFirebaseConfigured && db) {
      const messagesRef = ref(db, `rooms/${roomCode}/messages`);
      push(messagesRef, newMessage);
    } else {
      // Firebase 없을 때는 로컬 상태에만 추가 (휘발성 적용)
      const msgWithId = { ...newMessage, id: Date.now().toString() } as Message;
      setMessages(prev => [...prev, msgWithId]);
      setTimeout(() => {
        setMessages(prev => prev.filter(msg => msg.id !== msgWithId.id));
      }, 5000);
    }
    
    setInputText('');
  };

  const handleReaction = () => {
    const reactionMsg = {
      text: `${me.currentDrink} 짠!`,
      senderId: me.id,
      nickname: me.nickname,
      drinkType: me.currentDrink,
      timestamp: Date.now(),
      isReaction: true,
      randomX: Math.floor(Math.random() * 80),
      randomY: Math.floor(Math.random() * 60) + 10,
    };

    if (isFirebaseConfigured && db) {
      const messagesRef = ref(db, `rooms/${roomCode}/messages`);
      push(messagesRef, reactionMsg);
    } else {
      // Firebase 없을 때는 로컬 상태에만 추가
      const msgWithId = { ...reactionMsg, id: Date.now().toString() } as Message;
      setMessages(prev => [...prev, msgWithId]);
      setTimeout(() => {
        setMessages(prev => prev.filter(msg => msg.id !== msgWithId.id));
      }, 5000);
    }
  };

  const handleCopyInvite = () => {
    navigator.clipboard.writeText(`https://coffeetime.local/join/${roomCode}`);
    alert(`초대 링크가 복사되었습니다! (Code: ${roomCode})`);
  };

  const updateDrink = (drink: DrinkType) => {
    setMe(prev => ({ ...prev, currentDrink: drink }));
  };

  return {
    me,
    messages,
    inputText,
    setInputText,
    handleSendMessage,
    handleCopyInvite,
    updateDrink,
    handleReaction,
  };
}
