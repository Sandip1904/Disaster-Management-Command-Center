import React, { useCallback, useRef, useEffect } from 'react';
import ReactMap, { Marker, Source, Layer, Popup } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import useStore from '../../store/useStore';
import { useSocket } from '../../hooks/useSocket';
import { useMapbox } from '../../hooks/useMapbox';
import { motion } from 'framer-motion';

const layerStyle = {
  id: 'heatmap-layer',
  type: 'heatmap',
  paint: {
    'heatmap-weight': ['interpolate', ['linear'], ['get', 'mag'], 0, 0, 6, 1],
    'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 0, 1, 9, 3],
    'heatmap-color': [
      'interpolate',
      ['linear'],
      ['heatmap-density'],
      0, 'rgba(33,102,172,0)',
      0.2, 'rgb(103,169,207)',
      0.4, 'rgb(209,229,240)',
      0.6, 'rgb(253,219,199)',
      0.8, 'rgb(239,138,98)',
      1, 'rgb(178,24,43)'
    ],
  },
};

export default function MapView() {
  useSocket();
  const incidents = useStore((s) => s.incidents);
  const teams = useStore((s) => s.teams);
  const resources = useStore((s) => s.resources);
  const { mapStyle } = useMapbox();
  const mapRef = useRef(null);
  const [popupInfo, setPopupInfo] = React.useState(null);

  const onMapLoad = useCallback(() => {
    // Map is ready
  }, []);

  return (
    <div className="h-full w-full relative">
      <ReactMap
        ref={mapRef}
        {...mapStyle}
        mapboxAccessToken={import.meta.env.VITE_MAPBOX_TOKEN}
        onLoad={onMapLoad}
        style={{ width: '100%', height: '100%' }}
      >
        {/* Incident markers */}
        {incidents.map((inc) => (
          <Marker
            key={inc._id}
            longitude={inc.location?.coordinates?.[0] || 0}
            latitude={inc.location?.coordinates?.[1] || 0}
            onClick={(e) => {
              e.originalEvent.stopPropagation();
              setPopupInfo(inc);
            }}
          >
            <div className="w-5 h-5 bg-red-500 rounded-full border-2 border-white shadow-lg animate-pulse cursor-pointer" />
          </Marker>
        ))}

        {/* Rescue team markers */}
        {teams.map((team) => (
          <Marker
            key={team._id}
            longitude={team.location?.coordinates?.[0] || 0}
            latitude={team.location?.coordinates?.[1] || 0}
            anchor="bottom"
          >
            <div className="text-blue-400 text-xl cursor-pointer">🚁</div>
          </Marker>
        ))}

        {/* Resource markers */}
        {resources.map((res) => (
          <Marker
            key={res._id}
            longitude={res.location?.coordinates?.[0] || 0}
            latitude={res.location?.coordinates?.[1] || 0}
          >
            <div className="bg-green-600 text-white rounded px-1 py-0.5 text-xs font-bold shadow cursor-pointer">
              {res.type}
            </div>
          </Marker>
        ))}

        {/* Heatmap layer from incidents (dummy) */}
        <Source
          id="incidents-heat"
          type="geojson"
          data={{
            type: 'FeatureCollection',
            features: incidents.map((i) => ({
              type: 'Feature',
              properties: { mag: i.severity === 'critical' ? 5 : 3 },
              geometry: {
                type: 'Point',
                coordinates: i.location?.coordinates || [0, 0],
              },
            })),
          }}
        >
          <Layer {...layerStyle} />
        </Source>

        {popupInfo && (
          <Popup
            longitude={popupInfo.location?.coordinates?.[0] || 0}
            latitude={popupInfo.location?.coordinates?.[1] || 0}
            anchor="top"
            onClose={() => setPopupInfo(null)}
            closeButton={true}
            closeOnClick={false}
            className="z-50"
          >
            <div className="text-gray-900 text-sm">
              <strong>{popupInfo.title}</strong>
              <p>Status: {popupInfo.status}</p>
              <p>Severity: {popupInfo.severity}</p>
            </div>
          </Popup>
        )}
      </ReactMap>

      {/* Map Legend */}
      <div className="absolute bottom-4 right-4 bg-gray-900/80 backdrop-blur p-3 rounded-lg border border-gray-700 text-xs space-y-2">
        <div className="flex items-center gap-2"><span className="w-3 h-3 bg-red-500 rounded-full" /> Incident</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 bg-blue-500 rounded-full" /> Rescue Team</div>
        <div className="flex items-center gap-2"><span className="w-3 h-3 bg-green-500 rounded-full" /> Resource</div>
      </div>
    </div>
  );
}