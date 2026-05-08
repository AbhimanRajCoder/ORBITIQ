import { NewsArticle } from '@/types';

const CACHE_KEY = 'orbitiq_news_cache';
const CACHE_EXPIRY = 15 * 60 * 1000; // 15 minutes

interface CachedNews {
  articles: NewsArticle[];
  timestamp: number;
}

function getCachedNews(): NewsArticle[] | null {
  if (typeof window === 'undefined') return null;

  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;

    const parsed: CachedNews = JSON.parse(cached);
    if (Date.now() - parsed.timestamp > CACHE_EXPIRY) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }

    return parsed.articles;
  } catch {
    return null;
  }
}

function setCachedNews(articles: NewsArticle[]): void {
  if (typeof window === 'undefined') return;

  try {
    const cache: CachedNews = {
      articles,
      timestamp: Date.now(),
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
    // localStorage might be full
  }
}

export async function fetchSpaceNews(): Promise<NewsArticle[]> {
  // Check cache first
  const cached = getCachedNews();
  if (cached) return cached;

  // Use Spaceflight News API (free, no key needed)
  try {
    const response = await fetch(
      'https://api.spaceflightnewsapi.net/v4/articles/?limit=20&ordering=-published_at',
      { cache: 'no-store' }
    );

    if (!response.ok) {
      throw new Error(`News API error: ${response.status}`);
    }

    const data = await response.json();

    const articles: NewsArticle[] = data.results.map(
      (article: {
        title: string;
        summary: string;
        url: string;
        image_url: string;
        news_site: string;
        authors: { name: string }[];
        published_at: string;
        id: number;
      }) => ({
        title: article.title,
        description: article.summary,
        url: article.url,
        urlToImage: article.image_url,
        source: { id: null, name: article.news_site },
        author: article.authors?.[0]?.name || article.news_site,
        publishedAt: article.published_at,
        content: article.summary,
      })
    );

    setCachedNews(articles);
    return articles;
  } catch (error) {
    console.error('News fetch error:', error);
    throw error;
  }
}

export function searchArticles(
  articles: NewsArticle[],
  query: string
): NewsArticle[] {
  if (!query.trim()) return articles;
  const lowerQuery = query.toLowerCase();
  return articles.filter(
    (article) =>
      article.title.toLowerCase().includes(lowerQuery) ||
      (article.description?.toLowerCase().includes(lowerQuery) ?? false) ||
      (article.source.name?.toLowerCase().includes(lowerQuery) ?? false)
  );
}

export function sortArticles(
  articles: NewsArticle[],
  sortBy: 'date' | 'source'
): NewsArticle[] {
  return [...articles].sort((a, b) => {
    if (sortBy === 'date') {
      return (
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    }
    return a.source.name.localeCompare(b.source.name);
  });
}
