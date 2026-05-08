'use client';

import { motion } from 'framer-motion';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { GlassCard } from '@/components/ui/GlassCard';
import { StatSkeleton } from '@/components/ui/Skeleton';
import {
  Satellite, Users, Newspaper, Gauge,
} from 'lucide-react';

interface HeroStatsProps {
  issSpeed: number;
  astronautCount: number;
  newsCount: number;
  trackedPositions: number;
  latitude: number;
  longitude: number;
  isLoading: boolean;
}

export function HeroStats({
  issSpeed,
  astronautCount,
  newsCount,
  trackedPositions,
  latitude,
  longitude,
  isLoading,
}: HeroStatsProps) {
  const stats = [
    {
      key: 'speed',
      label: 'ISS Speed',
      icon: Gauge,
      suffix: ' km/h',
      value: issSpeed,
    },
    {
      key: 'latitude',
      label: 'Latitude',
      icon: Gauge,
      suffix: '°',
      value: latitude,
    },
    {
      key: 'longitude',
      label: 'Longitude',
      icon: Gauge,
      suffix: '°',
      value: longitude,
    },
    {
      key: 'astronauts',
      label: 'Personnel',
      icon: Users,
      suffix: '',
      value: astronautCount,
    },
    {
      key: 'news',
      label: 'Intelligence',
      icon: Newspaper,
      suffix: '',
      value: newsCount,
    },
    {
      key: 'tracking',
      label: 'Positions',
      icon: Satellite,
      suffix: '',
      value: trackedPositions,
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-12">
        {Array.from({ length: 6 }).map((_, i) => (
          <StatSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-16">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.key}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <GlassCard className="relative overflow-hidden group border-zinc-200/50 dark:border-zinc-800/50">
              <div className="relative">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>
                    {stat.label}
                  </span>
                  <div className="p-1.5 rounded-md bg-zinc-100 dark:bg-zinc-800">
                    <Icon className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-100" />
                  </div>
                </div>

                <div className="text-xl font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} decimals={stat.key === 'latitude' || stat.key === 'longitude' ? 2 : 0} />
                </div>

                <div className="mt-2 flex items-center gap-1.5 opacity-40">
                  <span className="inline-block w-1 h-1 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                  <span className="text-[9px] font-bold uppercase tracking-widest" style={{ color: 'var(--foreground)' }}>
                    Verified
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        );
      })}
    </div>
  );
}
