'use client';

interface LiveIndicatorProps {
  isConnected: boolean;
  label?: string;
}

export function LiveIndicator({ isConnected, label }: LiveIndicatorProps) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="relative flex items-center justify-center">
        {isConnected && (
          <span className="absolute inline-flex h-2 w-2 rounded-full bg-zinc-400 dark:bg-zinc-600 opacity-40 animate-ping" />
        )}
        <span
          className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
            isConnected ? 'bg-zinc-900 dark:bg-zinc-100' : 'bg-zinc-300 dark:bg-zinc-700'
          }`}
        />
      </div>
      {label && (
        <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>
          {label}
        </span>
      )}
    </div>
  );
}
