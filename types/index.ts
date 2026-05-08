// ============================================
// OrbitIQ — Type Definitions
// ============================================

// ISS Types
export interface ISSPosition {
  latitude: number;
  longitude: number;
  timestamp: number;
  speed?: number;
}

export interface ISSData {
  position: ISSPosition;
  positionHistory: ISSPosition[];
  speed: number;
  nearestLocation: string;
  astronauts: Astronaut[];
  astronautCount: number;
  lastUpdated: string;
  trackedPositions: number;
  isLoading: boolean;
  error: string | null;
}

export interface Astronaut {
  name: string;
  craft: string;
}

export interface AstronautResponse {
  message: string;
  number: number;
  people: Astronaut[];
}

export interface ISSLocationResponse {
  iss_position: {
    latitude: string;
    longitude: string;
  };
  timestamp: number;
  message: string;
}

// News Types
export interface NewsArticle {
  title: string;
  description: string;
  url: string;
  urlToImage: string | null;
  source: { id: string | null; name: string };
  author: string | null;
  publishedAt: string;
  content: string | null;
}

export interface NewsData {
  articles: NewsArticle[];
  filteredArticles: NewsArticle[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  sortBy: 'date' | 'source';
  lastFetched: number | null;
}

// Chatbot Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ChatState {
  messages: ChatMessage[];
  isOpen: boolean;
  isTyping: boolean;
}

// Theme Types
export type Theme = 'dark' | 'light';

// Chart Types
export interface SpeedDataPoint {
  timestamp: string;
  speed: number;
  time: string;
}

export interface NewsDistribution {
  name: string;
  value: number;
  color: string;
}

// Dashboard Stats
export interface DashboardStats {
  issSpeed: number;
  astronautCount: number;
  newsCount: number;
  trackedPositions: number;
}
