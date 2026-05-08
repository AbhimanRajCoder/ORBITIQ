'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useThemeStore } from '@/store/theme';
import { LiveIndicator } from '@/components/ui/LiveIndicator';
import {
  Rocket, Sun, Moon, Menu, X, Command,
} from 'lucide-react';

interface NavbarProps {
  isConnected: boolean;
  onCommandPalette: () => void;
}

export function Navbar({ isConnected, onCommandPalette }: NavbarProps) {
  const { theme, toggleTheme } = useThemeStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#tracking', label: 'ISS Tracking' },
    { href: '#analytics', label: 'System Analytics' },
    { href: '#news', label: 'Intelligence Feed' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-card-static min-h-[80px] flex items-center`}
      style={{
        backdropFilter: 'blur(var(--glass-blur))',
        borderRadius: 0,
        borderBottom: '1px solid var(--border)',
        background: 'var(--glass-bg)',
      }}
    >
      <div className="w-full px-8 sm:px-24">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3"
            whileHover={{ scale: 1.01 }}
          >
            <div className="relative">
              <div className="w-9 h-9 rounded-md bg-zinc-900 dark:bg-zinc-100 flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white dark:text-zinc-900" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold font-heading tracking-tight" style={{ color: 'var(--foreground)' }}>OrbitIQ</h1>
              <p className="text-[9px] font-bold tracking-[0.2em] uppercase opacity-60" style={{ color: 'var(--foreground)' }}>
                Mission Control
              </p>
            </div>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold tracking-tight transition-colors hover:text-[var(--primary)]"
                style={{ color: 'var(--muted-foreground)' }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <LiveIndicator isConnected={isConnected} label={isConnected ? 'Live' : 'Offline'} />

            <button
              onClick={onCommandPalette}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-semibold transition-all hover:bg-[var(--secondary)] hover:text-white"
              style={{ color: 'var(--muted-foreground)', border: '1px solid var(--border)' }}
            >
              <Command className="w-3 h-3" />
              <span>⌘K</span>
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-md transition-all hover:bg-[var(--secondary)] hover:text-white"
              style={{ color: 'var(--foreground)' }}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg"
            style={{ color: 'var(--foreground)' }}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden mt-4 pb-4 space-y-3"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block py-2 text-sm font-medium"
                  style={{ color: 'var(--muted-foreground)' }}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-4 pt-2">
                <LiveIndicator isConnected={isConnected} label={isConnected ? 'Live' : 'Offline'} />
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg"
                  style={{ color: 'var(--foreground)', background: 'var(--secondary)' }}
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
