import { ISSLocationResponse, AstronautResponse, ISSPosition } from '@/types';

const ISS_API_URL = 'http://api.open-notify.org/iss-now.json';
const ASTRONAUTS_API_URL = 'http://api.open-notify.org/astros.json';

export async function fetchISSPosition(): Promise<ISSPosition> {
  const response = await fetch(ISS_API_URL, { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`ISS API error: ${response.status}`);
  }

  const data: ISSLocationResponse = await response.json();

  return {
    latitude: parseFloat(data.iss_position.latitude),
    longitude: parseFloat(data.iss_position.longitude),
    timestamp: data.timestamp,
  };
}

export async function fetchAstronauts(): Promise<AstronautResponse> {
  const response = await fetch(ASTRONAUTS_API_URL, { cache: 'no-store' });

  if (!response.ok) {
    throw new Error(`Astronauts API error: ${response.status}`);
  }

  return response.json();
}
