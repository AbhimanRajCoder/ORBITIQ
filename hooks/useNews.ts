'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { NewsArticle } from '@/types';
import { fetchSpaceNews, searchArticles, sortArticles } from '@/services/news';

export function useNews() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'source'>('date');

  const loadNews = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchSpaceNews();
      setArticles(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch news');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refresh = useCallback(() => {
    // Clear cache
    if (typeof window !== 'undefined') {
      localStorage.removeItem('orbitiq_news_cache');
    }
    loadNews();
  }, [loadNews]);

  const filteredArticles = useMemo(() => {
    const searched = searchArticles(articles, searchQuery);
    return sortArticles(searched, sortBy);
  }, [articles, searchQuery, sortBy]);

  // Get source distribution for charts
  const sourceDistribution = useMemo(() => {
    const sources: Record<string, number> = {};
    articles.forEach((article) => {
      const name = article.source.name || 'Unknown';
      sources[name] = (sources[name] || 0) + 1;
    });

    const colors = [
      '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
      '#ec4899', '#f43f5e', '#f97316', '#eab308',
      '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6',
    ];

    return Object.entries(sources)
      .map(([name, value], i) => ({
        name,
        value,
        color: colors[i % colors.length],
      }))
      .sort((a, b) => b.value - a.value);
  }, [articles]);

  useEffect(() => {
    loadNews();
  }, [loadNews]);

  return {
    articles,
    filteredArticles,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    refresh,
    sourceDistribution,
  };
}
