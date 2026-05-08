'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { Astronaut } from '@/types';
import { Users } from 'lucide-react';

interface AstronautPanelProps {
  astronauts: Astronaut[];
  count: number;
}

export function AstronautPanel({ astronauts, count }: AstronautPanelProps) {
  // Group astronauts by craft
  const byCraft: Record<string, Astronaut[]> = {};
  astronauts.forEach((a) => {
    if (!byCraft[a.craft]) byCraft[a.craft] = [];
    byCraft[a.craft].push(a);
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <GlassCard hover={false}>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-800">
            <Users className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>
              Active Personnel
            </h2>
            <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'var(--muted-foreground)' }}>
              {count} In Orbit
            </p>
          </div>
        </div>

        <div className="space-y-4 max-h-[500px] overflow-y-auto hide-scrollbar">
          {Object.entries(byCraft).map(([craft, crew]) => (
            <div key={craft}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                  {craft}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-sm bg-zinc-100 dark:bg-zinc-800" style={{ color: 'var(--foreground)' }}>
                  {crew.length}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-1">
                {crew.map((astronaut, idx) => (
                  <motion.div
                    key={astronaut.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-3 px-3 py-2 rounded-md text-sm border border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-colors"
                    style={{ background: 'var(--secondary)' }}
                  >
                    <div className="w-5 h-5 rounded-full bg-zinc-300 dark:bg-zinc-700 flex items-center justify-center text-[10px] text-zinc-900 dark:text-zinc-100 font-bold">
                      {astronaut.name.charAt(0)}
                    </div>
                    <span className="font-medium" style={{ color: 'var(--foreground)' }}>{astronaut.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
