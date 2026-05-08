'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Satellite, Newspaper, BarChart3, MessageCircle, Sun, Moon, X,
} from 'lucide-react';
import { useThemeStore } from '@/store/theme';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const { theme, toggleTheme } = useThemeStore();

  const commands = useMemo(
    () => [
      { id: 'tracking', label: 'Go to ISS Tracking', icon: Satellite, action: () => { document.getElementById('tracking')?.scrollIntoView({ behavior: 'smooth' }); onClose(); } },
      { id: 'news', label: 'Go to News Intelligence', icon: Newspaper, action: () => { document.getElementById('news')?.scrollIntoView({ behavior: 'smooth' }); onClose(); } },
      { id: 'analytics', label: 'Go to Analytics', icon: BarChart3, action: () => { document.getElementById('analytics')?.scrollIntoView({ behavior: 'smooth' }); onClose(); } },
      { id: 'chat', label: 'Open AI Assistant', icon: MessageCircle, action: () => { onClose(); } },
      { id: 'theme', label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`, icon: theme === 'dark' ? Sun : Moon, action: () => { toggleTheme(); onClose(); } },
    ],
    [theme, toggleTheme, onClose]
  );

  const filtered = useMemo(() => {
    if (!query) return commands;
    return commands.filter((cmd) =>
      cmd.label.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, commands]);

  // Close on escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="cmd-overlay"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 z-[101] w-[500px] max-w-[calc(100vw-2rem)] rounded-2xl overflow-hidden"
            style={{
              background: 'var(--glass-bg)',
              backdropFilter: 'blur(24px)',
              border: '1px solid var(--glass-border)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
            }}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 p-4" style={{ borderBottom: '1px solid var(--border)' }}>
              <Search className="w-5 h-5" style={{ color: 'var(--muted-foreground)' }} />
              <input
                type="text"
                autoFocus
                placeholder="Type a command..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="bg-transparent border-none focus:bg-transparent focus:shadow-none p-0"
              />
              <button onClick={onClose}>
                <X className="w-4 h-4" style={{ color: 'var(--muted-foreground)' }} />
              </button>
            </div>

            {/* Commands */}
            <div className="p-2 max-h-[300px] overflow-y-auto">
              {filtered.map((cmd) => {
                const Icon = cmd.icon;
                return (
                  <button
                    key={cmd.id}
                    onClick={cmd.action}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-sm transition-colors"
                    style={{ color: 'var(--foreground)' }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = 'var(--secondary)';
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = 'transparent';
                    }}
                  >
                    <Icon className="w-4 h-4 text-violet-400" />
                    <span>{cmd.label}</span>
                  </button>
                );
              })}
              {filtered.length === 0 && (
                <p className="text-center py-6 text-sm" style={{ color: 'var(--muted-foreground)' }}>
                  No commands found
                </p>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
