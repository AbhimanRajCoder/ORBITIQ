'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { ISSPosition, Astronaut } from '@/types';
import { fetchISSPosition, fetchAstronauts } from '@/services/iss';
import { calculateSpeed } from '@/utils/haversine';
import { getNearestLocation } from '@/utils/helpers';

const MAX_HISTORY = 15;
const POLL_INTERVAL = 15000; // 15 seconds

export function useISS() {
  const [position, setPosition] = useState<ISSPosition | null>(null);
  const [positionHistory, setPositionHistory] = useState<ISSPosition[]>([]);
  const [speed, setSpeed] = useState(0);
  const [speedHistory, setSpeedHistory] = useState<{ timestamp: string; speed: number; time: string }[]>([]);
  const [nearestLocation, setNearestLocation] = useState('Calculating...');
  const [astronauts, setAstronauts] = useState<Astronaut[]>([]);
  const [astronautCount, setAstronautCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const newPosition = await fetchISSPosition();

      setPosition((prev) => {
        if (prev) {
          const timeDiffSeconds = Math.abs(newPosition.timestamp - prev.timestamp);
          const spd = timeDiffSeconds > 0
            ? calculateSpeed(
                { lat: prev.latitude, lng: prev.longitude },
                { lat: newPosition.latitude, lng: newPosition.longitude },
                timeDiffSeconds
              )
            : 0;

          // ISS speed is typically ~27,600 km/h - clamp unrealistic values
          const clampedSpeed = spd > 35000 ? 27600 : spd < 1000 ? 27600 : spd;
          setSpeed(clampedSpeed);

          const timeStr = new Date(newPosition.timestamp * 1000).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          });

          setSpeedHistory((prevHistory) => {
            const updated = [
              ...prevHistory,
              {
                timestamp: new Date(newPosition.timestamp * 1000).toISOString(),
                speed: clampedSpeed,
                time: timeStr,
              },
            ];
            return updated.slice(-30);
          });
        }
        return newPosition;
      });

      setPositionHistory((prev) => {
        const updated = [...prev, newPosition];
        return updated.slice(-MAX_HISTORY);
      });

      setNearestLocation(
        getNearestLocation(newPosition.latitude, newPosition.longitude)
      );

      setLastUpdated(
        new Date(newPosition.timestamp * 1000).toLocaleTimeString()
      );

      setIsLoading(false);
      setIsConnected(true);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch ISS data');
      setIsConnected(false);
      setIsLoading(false);
    }
  }, []);

  const fetchAstronautData = useCallback(async () => {
    try {
      const data = await fetchAstronauts();
      setAstronauts(data.people);
      setAstronautCount(data.number);
    } catch (err) {
      console.error('Astronaut fetch error:', err);
    }
  }, []);

  const refresh = useCallback(() => {
    setIsLoading(true);
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    fetchData();
    fetchAstronautData();

    intervalRef.current = setInterval(fetchData, POLL_INTERVAL);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchData, fetchAstronautData]);

  return {
    position,
    positionHistory,
    speed,
    speedHistory,
    nearestLocation,
    astronauts,
    astronautCount,
    isLoading,
    error,
    lastUpdated,
    isConnected,
    trackedPositions: positionHistory.length,
    refresh,
  };
}
