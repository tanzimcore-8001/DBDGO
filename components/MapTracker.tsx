import React, { useEffect, useState } from 'react';

// A stylized mockup of a US map with tracking dots
export const MapTracker: React.FC = () => {
  const [truckPosition, setTruckPosition] = useState({ x: 200, y: 150 });
  const [progress, setProgress] = useState(0);

  // Simulate truck movement along a path
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 0.5;
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Calculate generic path (simple curve for demo) from West to East
  useEffect(() => {
    // Start: San Franciscoish (50, 180) -> End: NYCish (450, 120)
    // Bezier control points logic simplified for linear interpolation for demo
    const startX = 50;
    const startY = 180;
    const endX = 450;
    const endY = 120;
    
    const currentX = startX + (endX - startX) * (progress / 100);
    const currentY = startY + (endY - startY) * (progress / 100) - Math.sin(progress * 0.05) * 30; // Add some curve

    setTruckPosition({ x: currentX, y: currentY });
  }, [progress]);

  return (
    <div className="w-full h-full bg-slate-800 rounded-xl overflow-hidden relative shadow-inner border border-slate-700">
      <div className="absolute top-4 left-4 z-10 bg-slate-900/80 backdrop-blur text-white p-3 rounded-lg border border-slate-700">
        <h4 className="text-xs uppercase text-slate-400 font-bold tracking-wider">Live Tracking</h4>
        <div className="text-xl font-mono text-green-400">TRUCK #88492</div>
        <div className="text-xs text-slate-300 mt-1">Speed: 65 MPH</div>
        <div className="text-xs text-slate-300">Dest: New York, NY</div>
        <div className="text-xs text-slate-300">ETA: 4h 23m</div>
      </div>

      <svg viewBox="0 0 500 300" className="w-full h-full opacity-60">
        {/* Abstract US Map Shape */}
        <path 
            d="M 20,20 L 480,20 L 480,280 L 150,280 L 20,150 Z" 
            fill="none" 
            stroke="#1e293b" 
            strokeWidth="1"
            className="hidden" 
        /> 
        {/* Grid Lines */}
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" />
        
        {/* Route Line */}
        <path
            d="M 50,180 Q 250,50 450,120"
            fill="none"
            stroke="#0ea5e9"
            strokeWidth="2"
            strokeDasharray="4 4"
            className="opacity-50"
        />

        {/* Moving Truck Indicator */}
        <circle cx={truckPosition.x} cy={truckPosition.y} r="6" fill="#f97316">
            <animate attributeName="r" values="6;10;6" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
        </circle>
        
        {/* Pulse Effect */}
        <circle cx={truckPosition.x} cy={truckPosition.y} r="20" fill="none" stroke="#f97316" strokeWidth="1" opacity="0.5">
             <animate attributeName="r" values="10;30" dur="1.5s" repeatCount="indefinite" />
             <animate attributeName="opacity" values="0.8;0" dur="1.5s" repeatCount="indefinite" />
        </circle>

        {/* Static Hubs */}
        {[
            {x: 80, y: 190}, {x: 150, y: 160}, {x: 220, y: 140}, 
            {x: 300, y: 130}, {x: 380, y: 110}, {x: 440, y: 125}
        ].map((hub, i) => (
            <circle key={i} cx={hub.x} cy={hub.y} r="3" fill="#38bdf8" className="opacity-70" />
        ))}
      </svg>
    </div>
  );
};