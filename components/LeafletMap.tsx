import React, { useEffect, useRef } from 'react';

interface LeafletMapProps {
  center: [number, number];
  zoom: number;
  markers?: Array<{ lat: number; lng: number; type: 'truck' | 'pickup' | 'dropoff' }>;
}

declare global {
  interface Window {
    L: any;
  }
}

const LeafletMap: React.FC<LeafletMapProps> = ({ center, zoom, markers }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const truckMarkerRef = useRef<any>(null);

  useEffect(() => {
    if (mapRef.current && !mapInstance.current && window.L) {
      const L = window.L;
      
      // Initialize Map
      mapInstance.current = L.map(mapRef.current, {
        zoomControl: false, 
        attributionControl: false
      }).setView(center, zoom);

      // Dark Mode Tile Layer for Premium Look
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
      }).addTo(mapInstance.current);

      // Simulated Route Line
      const routePoints = [
        [40.7357, -74.1724], // Newark
        [40.6500, -74.3000],
        [40.5000, -74.4500],
        [40.2171, -74.7429]  // Trenton
      ];
      
      // Create gradient-like path using multiple polylines or just a colored one
      L.polyline(routePoints, {
        color: '#f97316', // Orange
        weight: 4,
        opacity: 0.8,
        lineCap: 'round',
        dashArray: '10, 10' // Dashed line for effect
      }).addTo(mapInstance.current);

      // Custom Icon Factory
      const createIcon = (type: string) => {
        const color = type === 'truck' ? '#f97316' : type === 'pickup' ? '#10b981' : '#3b82f6';
        return L.divIcon({
          className: 'custom-div-icon',
          html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px ${color};"></div>`,
          iconSize: [12, 12],
          iconAnchor: [6, 6]
        });
      };

      // Add Markers
      markers?.forEach(m => {
        const marker = L.marker([m.lat, m.lng], { icon: createIcon(m.type) }).addTo(mapInstance.current);
        
        if (m.type === 'truck') {
            truckMarkerRef.current = marker;
            // Add Radar Pulse Effect for Truck
            const pulseIcon = L.divIcon({
                className: 'pulse-icon',
                html: '<div style="width: 60px; height: 60px; background-color: rgba(249, 115, 22, 0.2); border-radius: 50%; animation: ping 2s infinite;"></div>',
                iconSize: [60, 60],
                iconAnchor: [30, 30]
            });
            L.marker([m.lat, m.lng], { icon: pulseIcon, zIndexOffset: -100 }).addTo(mapInstance.current);
        }
      });
    }

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  // Simulate Truck Movement
  useEffect(() => {
      if (truckMarkerRef.current && window.L) {
          const interval = setInterval(() => {
              const currentLatLng = truckMarkerRef.current.getLatLng();
              // Move slightly south-west to simulate travel
              const newLat = currentLatLng.lat - 0.0003;
              const newLng = currentLatLng.lng - 0.0003;
              truckMarkerRef.current.setLatLng([newLat, newLng]);
              // Optional: Pan map to follow truck
              // mapInstance.current.panTo([newLat, newLng]);
          }, 1000);
          return () => clearInterval(interval);
      }
  }, []);

  return <div ref={mapRef} style={{ width: '100%', height: '100%', zIndex: 0 }} />;
};

export default LeafletMap;