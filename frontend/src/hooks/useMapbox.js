import { useMemo } from 'react';
import mapboxgl from 'mapbox-gl';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN || '';

export function useMapbox() {
  const style = useMemo(
    () => ({
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [77.209, 28.6139], // New Delhi default
      zoom: 10,
      attributionControl: false,
    }),
    []
  );

  return { mapStyle: style };
}