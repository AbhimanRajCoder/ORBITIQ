'use client';

import { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { useISS } from '@/hooks/useISS';
import { useNews } from '@/hooks/useNews';
import { useChat } from '@/hooks/useChat';
import { useThemeStore } from '@/store/theme';
import { Navbar } from '@/components/dashboard/Navbar';
import { HeroStats } from '@/components/dashboard/HeroStats';
import { AstronautPanel } from '@/components/dashboard/AstronautPanel';
import { NewsFeed } from '@/components/news/NewsFeed';
import { Chatbot } from '@/components/chatbot/Chatbot';
import { SpeedChart, DistributionChart } from '@/components/charts/Charts';
import { CommandPalette } from '@/components/dashboard/CommandPalette';
import { StarField } from '@/components/ui/StarField';
import { MapSkeleton } from '@/components/ui/Skeleton';

// Dynamically import the map component with SSR disabled (Leaflet requires browser APIs)
const ISSMap = dynamic(
  () => import('@/components/map/ISSMap').then((mod) => mod.ISSMap),
  { ssr: false, loading: () => <MapSkeleton /> }
);

export default function DashboardPage() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const { setTheme } = useThemeStore();

  // ISS Data
  const iss = useISS();

  // News Data
  const news = useNews();

  // Chat
  const chat = useChat(
    iss.position,
    iss.speed,
    iss.astronauts,
    news.articles,
    iss.positionHistory,
    iss.nearestLocation
  );

  // Initialize theme from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('orbitiq_theme') as 'dark' | 'light' | null;
    if (saved) {
      setTheme(saved);
    }
  }, [setTheme]);

  // Keyboard shortcut for command palette
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    },
    []
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="min-h-screen relative">
      {/* Animated space background */}
      <div className="space-bg" />
      <StarField />

      {/* Navbar */}
      <Navbar
        isConnected={iss.isConnected}
        onCommandPalette={() => setCommandPaletteOpen(true)}
      />

      {/* Main Content */}
      <main className="w-full px-8 sm:px-24 pt-56 pb-24 space-y-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left mb-12 border-l-2 border-zinc-200 dark:border-zinc-800 pl-6"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] opacity-40 mb-3" style={{ color: 'var(--foreground)' }}>
            Mission Control Framework
          </p>
          <p className="text-sm sm:text-base leading-relaxed opacity-60" style={{ color: 'var(--foreground)' }}>
            Real-time orbital tracking and news analytics. 
            Providing high-fidelity insights for global space operations.
          </p>
        </motion.div>

        {/* Hero Stats */}
        <HeroStats
          issSpeed={iss.speed}
          astronautCount={iss.astronauts.length}
          newsCount={news.articles.length}
          trackedPositions={iss.positionHistory.length}
          latitude={iss.position?.latitude || 0}
          longitude={iss.position?.longitude || 0}
          isLoading={iss.isLoading}
        />

        {/* ISS Tracking Section */}
        <section id="tracking" className="scroll-mt-24">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] font-bold mb-6 tracking-[0.3em] uppercase opacity-50"
            style={{ color: 'var(--foreground)' }}
          >
            Orbital Position
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <ISSMap
                  position={iss.position}
                  positionHistory={iss.positionHistory}
                  nearestLocation={iss.nearestLocation}
                  lastUpdated={iss.lastUpdated}
                  isConnected={iss.isConnected}
                  trackedPositions={iss.trackedPositions}
                  isLoading={iss.isLoading}
                  onRefresh={iss.refresh}
                />
            </div>
            <div>
              <AstronautPanel
                astronauts={iss.astronauts}
                count={iss.astronautCount}
              />
            </div>
          </div>
        </section>

        {/* Analytics Section */}
        <section id="analytics" className="scroll-mt-24">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] font-bold mb-6 tracking-[0.3em] uppercase opacity-50"
            style={{ color: 'var(--foreground)' }}
          >
            System Analytics
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SpeedChart data={iss.speedHistory} />
            <DistributionChart data={news.sourceDistribution} />
          </div>
        </section>

        {/* News Section */}
        <section id="news" className="scroll-mt-24">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] font-bold mb-6 tracking-[0.3em] uppercase opacity-50"
            style={{ color: 'var(--foreground)' }}
          >
            Intelligence Reports
          </motion.h2>

          <NewsFeed
            articles={news.filteredArticles}
            isLoading={news.isLoading}
            error={news.error}
            searchQuery={news.searchQuery}
            onSearchChange={news.setSearchQuery}
            sortBy={news.sortBy}
            onSortChange={news.setSortBy}
            onRefresh={news.refresh}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-zinc-200 dark:border-zinc-800">
        <div className="w-full px-8 sm:px-24 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-40" style={{ color: 'var(--foreground)' }}>
            &copy; 2026 OrbitIQ Systems Operations
          </p>
          <div className="flex gap-6">
            {['Privacy Protocol', 'System Status', 'Terminal Access'].map((item) => (
              <span key={item} className="text-[10px] font-bold uppercase tracking-widest opacity-40 hover:opacity-100 cursor-pointer transition-opacity" style={{ color: 'var(--foreground)' }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </footer>

      {/* Chatbot */}
      <Chatbot
        messages={chat.messages}
        isOpen={chat.isOpen}
        isTyping={chat.isTyping}
        onSendMessage={chat.sendMessage}
        onClearChat={chat.clearChat}
        onToggleChat={chat.toggleChat}
        scrollRef={chat.scrollRef}
      />

      {/* Command Palette */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
    </div>
  );
}
