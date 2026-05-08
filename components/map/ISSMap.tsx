'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { ISSPosition } from '@/types';
import { GlassCard } from '@/components/ui/GlassCard';
import { LiveIndicator } from '@/components/ui/LiveIndicator';
import { MapSkeleton } from '@/components/ui/Skeleton';
import { motion } from 'framer-motion';
import {
  RefreshCw, MapPin, Navigation, Clock,
} from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Fix leaflet default icon issue
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const issIcon = typeof window !== 'undefined'
  ? L.divIcon({
      className: 'iss-marker',
      html: `
        <div class="relative flex items-center justify-center">
          <div class="absolute w-8 h-8 bg-white/20 rounded-full animate-ping"></div>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L14.5 9H21L15.5 13.5L18 20.5L12 16L6 20.5L8.5 13.5L3 9H9.5L12 2Z" fill="white" stroke="#09090b" stroke-width="1.5" stroke-linejoin="round"/>
            <circle cx="12" cy="12" r="2" fill="#09090b"/>
          </svg>
        </div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
    })
  : undefined;

function MapUpdater({ position }: { position: ISSPosition }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo([position.latitude, position.longitude], map.getZoom(), {
      duration: 1.5,
    });
  }, [map, position]);

  return null;
}

interface ISSMapProps {
  position: ISSPosition | null;
  positionHistory: ISSPosition[];
  nearestLocation: string;
  lastUpdated: string;
  isConnected: boolean;
  trackedPositions: number;
  isLoading: boolean;
  onRefresh: () => void;
}

export function ISSMap({
  position,
  positionHistory,
  nearestLocation,
  lastUpdated,
  isConnected,
  trackedPositions,
  isLoading,
  onRefresh,
}: ISSMapProps) {
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    setMapReady(true);
  }, []);

  if (isLoading || !mapReady) {
    return <MapSkeleton />;
  }

  const trajectoryPositions: [number, number][] = positionHistory.map((p) => [
    p.latitude,
    p.longitude,
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <GlassCard className="overflow-hidden" hover={false}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-zinc-100 dark:bg-zinc-800">
              <Navigation className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-tight" style={{ color: 'var(--foreground)' }}>
                Orbital Trajectory
              </h2>
              <div className="flex items-center gap-2 mt-0.5">
                <LiveIndicator isConnected={isConnected} />
                <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>
                  Active Feed
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onRefresh}
            className="flex items-center gap-2 px-4 py-2 font-bold uppercase tracking-widest text-[10px] bg-zinc-900 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-900 hover:opacity-90"
          >
            <RefreshCw className="w-3 h-3" />
            Recalibrate
          </button>
        </div>

        {/* Map */}
        <div className="rounded-xl overflow-hidden" style={{ height: '500px', border: '1px solid var(--border)' }}>
          {position && (
            <MapContainer
              center={[position.latitude, position.longitude]}
              zoom={3}
              style={{ height: '100%', width: '100%' }}
              zoomControl={true}
            >
              <TileLayer
                attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />

              {issIcon && (
                <Marker
                  position={[position.latitude, position.longitude]}
                  icon={issIcon}
                >
                  <Popup>
                    <div style={{ color: '#000', fontSize: '11px', fontWeight: 'bold' }}>
                      Station Profile<br />
                      Lat: {position.latitude.toFixed(4)}°<br />
                      Lon: {position.longitude.toFixed(4)}°<br />
                      Location: {nearestLocation}
                    </div>
                  </Popup>
                </Marker>
              )}

              {trajectoryPositions.length > 1 && (
                <Polyline
                  positions={trajectoryPositions}
                  pathOptions={{
                    color: '#a1a1aa',
                    weight: 1,
                    opacity: 0.5,
                    dashArray: '4, 8',
                  }}
                />
              )}

              <MapUpdater position={position} />
            </MapContainer>
          )}
        </div>

        {/* Info Bar */}
        {position && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>
              <MapPin className="w-3 h-3" />
              <span>
                {position.latitude.toFixed(2)} / {position.longitude.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>
              <Navigation className="w-3 h-3" />
              <span>{nearestLocation}</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>
              <Clock className="w-3 h-3" />
              <span>{lastUpdated}</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--muted-foreground)' }}>
              <MapPin className="w-3 h-3" />
              <span>{trackedPositions} Tracked</span>
            </div>
          </div>
        )}
      </GlassCard>
    </motion.div>
  );
}
