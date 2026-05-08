import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTimestamp(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

export function debounce<T extends (...args: unknown[]) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

/**
 * Get the nearest known location for ISS coordinates
 */
export function getNearestLocation(lat: number, lon: number): string {
  // Major ocean/region detection based on coordinates
  if (lat > 60) return 'Arctic Region';
  if (lat < -60) return 'Antarctic Region';

  // Pacific Ocean
  if ((lon > 140 || lon < -100) && lat > -60 && lat < 60) {
    if (lat > 20) return 'North Pacific Ocean';
    if (lat < -20) return 'South Pacific Ocean';
    return 'Central Pacific Ocean';
  }

  // Atlantic Ocean
  if (lon > -80 && lon < -10) {
    if (lat > 20) return 'North Atlantic Ocean';
    if (lat < -20) return 'South Atlantic Ocean';
    return 'Central Atlantic Ocean';
  }

  // Indian Ocean
  if (lon > 40 && lon < 110 && lat < 20 && lat > -60) {
    return 'Indian Ocean';
  }

  // Continents / regions
  if (lat > 35 && lat < 72 && lon > -10 && lon < 40) return 'Europe';
  if (lat > 15 && lat < 55 && lon > 60 && lon < 140) return 'Asia';
  if (lat > 24 && lat < 50 && lon > -130 && lon < -60) return 'North America';
  if (lat > -10 && lat < 24 && lon > -120 && lon < -60) return 'Central America';
  if (lat > -56 && lat < -10 && lon > -82 && lon < -34) return 'South America';
  if (lat > -35 && lat < 37 && lon > -18 && lon < 52) return 'Africa';
  if (lat > -50 && lat < -10 && lon > 110 && lon < 180) return 'Australia / Oceania';

  return `${lat.toFixed(1)}°${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(1)}°${lon >= 0 ? 'E' : 'W'}`;
}
