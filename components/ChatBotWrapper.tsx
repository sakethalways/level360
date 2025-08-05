'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const ChatBot = dynamic(() => import('./ChatBot'), {
  ssr: false,
  loading: () => null
});

export default function ChatBotWrapper() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return <ChatBot />;
}
