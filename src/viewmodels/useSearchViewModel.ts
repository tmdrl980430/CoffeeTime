import { useState } from 'react';

export function useSearchViewModel(onTriggerChat: () => void) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFalling, setIsFalling] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.toLowerCase() === 'coffee time') {
      triggerAntiGravity();
    }
  };

  const triggerAntiGravity = () => {
    setIsFalling(true);
    // 1.5초 후 뷰모델을 사용하는 뷰를 통해 부모(App)에게 채팅창 전환을 알림
    setTimeout(() => {
      onTriggerChat();
    }, 1500);
  };

  return {
    searchTerm,
    setSearchTerm,
    isFalling,
    handleSearchSubmit,
  };
}
