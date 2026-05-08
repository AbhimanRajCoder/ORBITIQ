'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { SpeedDataPoint, NewsDistribution } from '@/types';
import { Activity, PieChart as PieChartIcon } from 'lucide-react';

interface SpeedChartProps {
  data: SpeedDataPoint[];
}

export function SpeedChart({ data }: SpeedChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <GlassCard hover={false}>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-800">
            <Activity className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>
              Velocity Metrics
            </h2>
            <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'var(--muted-foreground)' }}>
              {data.length} Point Analysis • KM/H
            </p>
          </div>
        </div>

        <div style={{ width: '100%', height: 400 }}>
          <ResponsiveContainer>
            <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id="speedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#71717a" stopOpacity={0.1} />
                  <stop offset="100%" stopColor="#71717a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(113, 113, 122, 0.1)" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 9, fill: 'var(--muted-foreground)', fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 9, fill: 'var(--muted-foreground)', fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
                domain={['dataMin - 1000', 'dataMax + 1000']}
              />
              <Tooltip
                contentStyle={{
                  background: 'var(--background)',
                  border: '1px solid var(--border)',
                  borderRadius: '0.25rem',
                  fontSize: '10px',
                  fontWeight: 'bold',
                  color: 'var(--foreground)',
                }}
              />
              <Line
                type="monotone"
                dataKey="speed"
                stroke="var(--foreground)"
                strokeWidth={1.5}
                dot={false}
                activeDot={{ r: 4, fill: 'var(--foreground)' }}
                fill="url(#speedGradient)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </motion.div>
  );
}

interface DistributionChartProps {
  data: NewsDistribution[];
}

export function DistributionChart({ data }: DistributionChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      <GlassCard hover={false}>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-800">
            <PieChartIcon className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>
              Source Distribution
            </h2>
            <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'var(--muted-foreground)' }}>
              Analysis by Provider
            </p>
          </div>
        </div>

        <div style={{ width: '100%', height: 400 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                animationBegin={0}
                animationDuration={800}
              >
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={['#18181b', '#3f3f46', '#71717a', '#a1a1aa'][index % 4]} 
                    stroke="none" 
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'var(--background)',
                  border: '1px solid var(--border)',
                  borderRadius: '0.25rem',
                  fontSize: '10px',
                  fontWeight: 'bold',
                  color: 'var(--foreground)',
                }}
              />
              <Legend
                wrapperStyle={{ fontSize: '9px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </motion.div>
  );
}
