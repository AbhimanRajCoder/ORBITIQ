'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NewsArticle } from '@/types';
import { GlassCard } from '@/components/ui/GlassCard';
import { CardSkeleton } from '@/components/ui/Skeleton';
import { formatDate, truncateText } from '@/utils/helpers';
import {
  Search, RefreshCw, SortAsc, ArrowUpRight, Newspaper, X, AlertTriangle,
} from 'lucide-react';

interface NewsFeedProps {
  articles: NewsArticle[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: 'date' | 'source';
  onSortChange: (sort: 'date' | 'source') => void;
  onRefresh: () => void;
}

export function NewsFeed({
  articles,
  isLoading,
  error,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onRefresh,
}: NewsFeedProps) {
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <GlassCard hover={false}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-800">
              <Newspaper className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>
                Intelligence Feed
              </h2>
              <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'var(--muted-foreground)' }}>
                {articles.length} Reports Logged
              </p>
            </div>
          </div>
          <button
            onClick={onRefresh}
            className="flex items-center gap-2 px-4 py-2 font-bold uppercase tracking-widest text-[10px] bg-zinc-900 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-900 hover:opacity-90"
          >
            <RefreshCw className="w-3 h-3" />
            Synchronize
          </button>
        </div>

        {/* Search & Sort */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
            <input
              type="text"
              placeholder="Filter intelligence database..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as 'date' | 'source')}
              className="w-auto font-bold uppercase tracking-wider"
            >
              <option value="date">Latest Intelligence</option>
              <option value="source">Sort by Source</option>
            </select>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="flex items-center gap-3 p-4 rounded-lg mb-4" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <div>
              <p className="text-sm text-red-400 font-medium">Failed to load news</p>
              <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>{error}</p>
            </div>
            <button
              onClick={onRefresh}
              className="ml-auto px-3 py-1.5 rounded-lg text-xs font-medium bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Articles Grid */}
        {!isLoading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[800px] overflow-y-auto hide-scrollbar pr-1">
            <AnimatePresence>
              {articles.map((article, idx) => (
                <motion.article
                  key={article.url}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: idx * 0.05 }}
                  className="rounded-lg overflow-hidden transition-all border border-zinc-200/50 dark:border-zinc-800/50 hover:border-zinc-400 dark:hover:border-zinc-600"
                  style={{
                    background: 'var(--secondary)',
                  }}
                >
                  {/* Image */}
                  {article.urlToImage && !imageErrors.has(article.url) && (
                    <div className="relative h-44 overflow-hidden grayscale-[0.2] hover:grayscale-0 transition-all duration-500">
                      <img
                        src={article.urlToImage}
                        alt={article.title}
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        onError={() =>
                          setImageErrors((prev) => new Set(prev).add(article.url))
                        }
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <span className="absolute bottom-3 left-3 text-[9px] font-bold tracking-widest uppercase px-2 py-1 rounded-sm bg-white/10 backdrop-blur-md text-white border border-white/10">
                        {article.source.name}
                      </span>
                    </div>
                  )}

                  <div className="p-4">
                    <h3 className="text-sm font-semibold leading-snug mb-2 line-clamp-2" style={{ color: 'var(--foreground)' }}>
                      {article.title}
                    </h3>

                    {article.description && (
                      <p className="text-xs leading-relaxed mb-3 line-clamp-2" style={{ color: 'var(--muted-foreground)' }}>
                        {truncateText(article.description, 150)}
                      </p>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[10px]" style={{ color: 'var(--muted-foreground)' }}>
                        {article.author && (
                          <span>{truncateText(article.author, 20)}</span>
                        )}
                        <span>•</span>
                        <span>{formatDate(article.publishedAt)}</span>
                      </div>

                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                      >
                        Source File
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && articles.length === 0 && (
          <div className="text-center py-12">
            <Newspaper className="w-12 h-12 mx-auto mb-3" style={{ color: 'var(--muted-foreground)' }} />
            <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
              No articles found matching your search.
            </p>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
}
