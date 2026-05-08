'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatMessage } from '@/types';
import ReactMarkdown from 'react-markdown';
import {
  MessageCircle, X, Send, Trash2, Bot, User,
} from 'lucide-react';

interface ChatbotProps {
  messages: ChatMessage[];
  isOpen: boolean;
  isTyping: boolean;
  onSendMessage: (content: string) => void;
  onClearChat: () => void;
  onToggleChat: () => void;
  scrollRef: React.RefObject<HTMLDivElement | null>;
}

export function Chatbot({
  messages,
  isOpen,
  isTyping,
  onSendMessage,
  onClearChat,
  onToggleChat,
  scrollRef,
}: ChatbotProps) {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        onClick={onToggleChat}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-md flex items-center justify-center shadow-2xl"
        style={{
          background: 'var(--foreground)',
          color: 'var(--background)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-5 h-5" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              className="relative"
            >
              <MessageCircle className="w-5 h-5" />
              {messages.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-zinc-500 border-2 border-current" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] rounded-2xl overflow-hidden"
            style={{
              background: 'var(--glass-bg)',
              backdropFilter: 'blur(24px)',
              border: '1px solid var(--glass-border)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between p-4"
              style={{
                background: 'var(--secondary)',
                borderBottom: '1px solid var(--glass-border)',
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white dark:text-zinc-900" />
                </div>
                <div>
                  <h3 className="text-sm font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>
                    Intelligence Assistant
                  </h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-60" style={{ color: 'var(--foreground)' }}>
                    Secure Feed
                  </p>
                </div>
              </div>

              <button
                onClick={onClearChat}
                className="p-1.5 rounded-md transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
                style={{ color: 'var(--muted-foreground)' }}
                title="Flush Session"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="h-[400px] overflow-y-auto p-4 space-y-4 hide-scrollbar"
            >
              {messages.length === 0 && (
                <div className="text-center py-12">
                  <Bot className="w-10 h-10 mx-auto mb-4 opacity-10" style={{ color: 'var(--foreground)' }} />
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--muted-foreground)' }}>
                    Ready for Query
                  </p>
                </div>
              )}

              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className="w-7 h-7 rounded-md flex-shrink-0 flex items-center justify-center border border-zinc-200 dark:border-zinc-800"
                    style={{ background: 'var(--secondary)' }}
                  >
                    {msg.role === 'user' ? (
                      <User className="w-3.5 h-3.5" style={{ color: 'var(--foreground)' }} />
                    ) : (
                      <Bot className="w-3.5 h-3.5" style={{ color: 'var(--foreground)' }} />
                    )}
                  </div>
                  <div className={`chat-bubble ${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`}>
                    <ReactMarkdown
                      components={{
                        p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                        strong: ({ children }) => <strong className="font-bold text-zinc-900 dark:text-white">{children}</strong>,
                        ul: ({ children }) => <ul className="list-disc list-inside space-y-1 mb-2">{children}</ul>,
                        code: ({ children }) => (
                          <code className="px-1.5 py-0.5 rounded-sm text-[10px] bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                            {children}
                          </code>
                        ),
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-3 items-start"
                >
                  <div className="w-7 h-7 rounded-md flex-shrink-0 flex items-center justify-center border border-zinc-200 dark:border-zinc-800" style={{ background: 'var(--secondary)' }}>
                    <Bot className="w-3.5 h-3.5" style={{ color: 'var(--foreground)' }} />
                  </div>
                  <div className="flex gap-1.5 items-center px-4 py-3 rounded-md bg-transparent border border-zinc-200 dark:border-zinc-800">
                    <span className="w-1 h-1 rounded-full bg-zinc-400 dark:bg-zinc-600 animate-pulse" />
                    <span className="w-1 h-1 rounded-full bg-zinc-400 dark:bg-zinc-600 animate-pulse" style={{ animationDelay: '200ms' }} />
                    <span className="w-1 h-1 rounded-full bg-zinc-400 dark:bg-zinc-600 animate-pulse" style={{ animationDelay: '400ms' }} />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Suggested Questions */}
            {messages.length === 0 && !isTyping && (
              <div className="px-4 pb-3 flex flex-wrap gap-2">
                {[
                  'What is the current ISS position?',
                  'Who are the astronauts in space?',
                  'Latest space intelligence?',
                ].map((q) => (
                  <button
                    key={q}
                    onClick={() => onSendMessage(q)}
                    className="chat-quick-query"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="chat-input-area"
            >
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter system query..."
                  disabled={isTyping}
                  className="text-[11px] bg-transparent border-zinc-200 dark:border-zinc-800 focus:ring-0 focus:border-zinc-400"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="p-2.5 rounded-md transition-all disabled:opacity-40 hover:invert"
                  style={{
                    background: 'var(--foreground)',
                  }}
                >
                  <Send className="w-3.5 h-3.5 text-white dark:text-zinc-900" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
