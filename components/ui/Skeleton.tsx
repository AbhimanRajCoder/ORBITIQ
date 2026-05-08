'use client';

import { cn } from '@/utils/helpers';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn('skeleton', className)} />;
}

export function CardSkeleton() {
  return (
    <div className="glass-card-static p-6 space-y-4">
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-40 w-full" />
      <div className="space-y-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
      </div>
      <div className="flex gap-3">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-16" />
      </div>
    </div>
  );
}

export function StatSkeleton() {
  return (
    <div className="glass-card-static p-6 space-y-3">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="h-8 w-32" />
      <Skeleton className="h-3 w-20" />
    </div>
  );
}

export function MapSkeleton() {
  return (
    <div className="glass-card-static p-6">
      <Skeleton className="h-3 w-40 mb-4" />
      <Skeleton className="h-[400px] w-full rounded-xl" />
    </div>
  );
}
