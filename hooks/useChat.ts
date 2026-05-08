'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { ChatMessage, ISSPosition, NewsArticle, Astronaut } from '@/types';
import { sendChatMessage } from '@/services/chat';
import { generateId } from '@/utils/helpers';

const MAX_MESSAGES = 30;
const STORAGE_KEY = 'orbitiq_chat_history';

export function useChat(
  issPosition: ISSPosition | null,
  issSpeed: number,
  astronauts: Astronaut[],
  newsArticles: NewsArticle[],
  positionHistory: ISSPosition[],
  nearestLocation: string
) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load chat history from localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setMessages(JSON.parse(stored));
      }
    } catch {
      // ignore
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-MAX_MESSAGES)));
    } catch {
      // ignore
    }
  }, [messages]);

  // Auto scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim()) return;

      const userMessage: ChatMessage = {
        id: generateId(),
        role: 'user',
        content: content.trim(),
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsTyping(true);

      try {
        const response = await sendChatMessage(
          content,
          messages,
          issPosition,
          issSpeed,
          astronauts,
          newsArticles,
          positionHistory,
          nearestLocation
        );

        const assistantMessage: ChatMessage = {
          id: generateId(),
          role: 'assistant',
          content: response,
          timestamp: Date.now(),
        };

        setMessages((prev) => [...prev, assistantMessage].slice(-MAX_MESSAGES));
      } catch {
        const errorMessage: ChatMessage = {
          id: generateId(),
          role: 'assistant',
          content:
            'Sorry, I encountered an error processing your request. Please try again.',
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsTyping(false);
      }
    },
    [messages, issPosition, issSpeed, astronauts, newsArticles, positionHistory, nearestLocation]
  );

  const clearChat = useCallback(() => {
    setMessages([]);
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const toggleChat = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return {
    messages,
    isOpen,
    isTyping,
    sendMessage,
    clearChat,
    toggleChat,
    setIsOpen,
    scrollRef,
  };
}
