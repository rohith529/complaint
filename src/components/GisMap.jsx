import React, { useState } from 'react';
import { 
  MapPin, 
  ShieldAlert, 
  Droplets, 
  Zap, 
  Construction, 
  Trash2, 
  Bus, 
  X,
  Navigation,
  Layers,
  Building
} from 'lucide-react';

const WARDS = [
  { id: 'W1', name: 'Ward 1 - Central Circle', x: 25, y: 30, zone: 'Zone 1' },
  { id: 'W2', name: 'Ward 2 - Civil Lines', x: 45, y: 20, zone: 'Zone 1' },
  { id: 'W3', name: 'Ward 3 - Tech Park', x: 70, y: 25, zone: 'Zone 2' },
  { id: 'W4', name: 'Ward 4 - Dilsukhnagar Main', x: 30, y: 55, zone: 'Zone 2' },
  { id: 'W5', name: 'Ward 5 - Kukatpally Housing', x: 60, y: 60, zone: 'Zone 3' },
  { id: 'W6', name: 'Ward 6 - Hospital Campus', x: 80, y: 50, zone: 'Zone 3' },
  { id: 'W7', name: 'Ward 7 - Railway Road', x: 20, y: 75, zone: 'Zone 4' },
  { id: 'W8', name: 'Ward 8 - Bus Terminal', x: 50, y: 80, zone: 'Zone 4' }
];

export default function GisMap({ complaints = [], onSelectWardLocation }) {
  const [selectedPin, setSelectedPin] = useState(null);
  const [activeZone, setActiveZone] = useState('ALL');

  // Map complaint tickets to ward coordinates dynamically
  const pinItems = complaints.map((c, idx) => {
    const ward = WARDS[idx % WARDS.length];
    return {
      ...c,
      wardName: ward.name,
      x: ward.x + ((idx * 7) % 15) - 7,
      y: ward.y + ((idx * 9) % 15) - 7
    };
  });

  return (
    <div className="glass-panel p-6 rounded-2xl mb-8 relative">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-base font-extrabold text-white flex items-center gap-2">
            <Navigation className="w-4 h-4 text-indigo-400" />
            Interactive City GIS Ward Map & Urgent Hazard Pins
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Real-time geospatial visualization of complaints across Municipal Wards 1-15.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1 text-rose-300">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span> Critical (2h SLA)
          </span>
          <span className="flex items-center gap-1 text-amber-300">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> High (12h SLA)
          </span>
          <span className="flex items-center gap-1 text-blue-300">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Medium/Low
          </span>
        </div>
      </div>

      {/* SVG Canvas Map */}
      <div className="relative w-full h-80 bg-slate-950/80 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center">
        
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        {/* Zone Boundaries SVG */}
        <svg className="absolute inset-0 w-full h-full stroke-slate-800/80 fill-none text-[10px]" xmlns="http://www.w3.org/2000/svg">
          <path d="M 10 10 L 350 10 L 350 150 L 10 150 Z" className="stroke-indigo-500/20 fill-indigo-950/10" />
          <path d="M 350 10 L 700 10 L 700 150 L 350 150 Z" className="stroke-purple-500/20 fill-purple-950/10" />
          <path d="M 10 150 L 350 150 L 350 300 L 10 300 Z" className="stroke-teal-500/20 fill-teal-950/10" />
          <path d="M 350 150 L 700 150 L 700 300 L 350 300 Z" className="stroke-amber-500/20 fill-amber-950/10" />

          <text x="30" y="30" fill="#64748b" className="font-bold">ZONE 1 (NORTH)</text>
          <text x="370" y="30" fill="#64748b" className="font-bold">ZONE 2 (EAST)</text>
          <text x="30" y="170" fill="#64748b" className="font-bold">ZONE 3 (WEST)</text>
          <text x="370" y="170" fill="#64748b" className="font-bold">ZONE 4 (SOUTH)</text>
        </svg>

        {/* Interactive Complaint Pins */}
        {pinItems.map((pin) => {
          const isCritical = pin.priority.level === 'CRITICAL';
          const isHigh = pin.priority.level === 'HIGH';

          return (
            <button
              key={pin.ticketId}
              onClick={() => setSelectedPin(pin)}
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 group transition-all z-20 ${
                selectedPin?.ticketId === pin.ticketId ? 'scale-125 z-30' : 'hover:scale-110'
              }`}
              title={`${pin.ticketId}: ${pin.category.name}`}
            >
              <div className={`relative flex items-center justify-center w-7 h-7 rounded-full text-white font-bold shadow-lg transition-all ${
                isCritical 
                  ? 'bg-rose-600 shadow-rose-600/50 text-glow-rose' 
                  : isHigh 
                  ? 'bg-amber-500 text-black shadow-amber-500/40' 
                  : 'bg-indigo-600 shadow-indigo-600/40'
              }`}>
                {isCritical && (
                  <span className="absolute -inset-1 rounded-full bg-rose-500 animate-ping opacity-60"></span>
                )}
                <MapPin className="w-4 h-4 relative z-10" />
              </div>

              {/* Tooltip on hover */}
              <div className="opacity-0 group-hover:opacity-100 transition-all pointer-events-none absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-[10px] text-slate-100 whitespace-nowrap shadow-xl z-30">
                <span className="font-bold">{pin.ticketId}</span> ({pin.detectedLanguage.code.toUpperCase()}) - {pin.category.name}
              </div>
            </button>
          );
        })}

        {/* Map Click Instructions Overlay */}
        <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-indigo-400" />
          <span>Click any pin to inspect real-time complaint, translation & field squad dispatch status.</span>
        </div>

      </div>

      {/* Selected Pin Drawer / Popover Modal */}
      {selectedPin && (
        <div className="mt-4 p-4 rounded-xl bg-slate-900 border border-indigo-500/30 flex flex-col md:flex-row items-start justify-between gap-4 animate-fadeIn">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-xs text-indigo-400">#{selectedPin.ticketId}</span>
              <span className={`text-[10px] px-2 py-0.5 font-bold rounded ${
                selectedPin.priority.level === 'CRITICAL' ? 'bg-rose-600 text-white' : 'bg-amber-500 text-black'
              }`}>
                {selectedPin.priority.level} PRIORITY
              </span>
              <span className="text-xs text-slate-300 font-semibold">{selectedPin.category.name}</span>
            </div>
            <p className="text-xs text-slate-100 italic">
              "{selectedPin.originalText}"
            </p>
            {selectedPin.translation?.isTranslated && (
              <p className="text-xs text-slate-400">
                English Translation: <span className="text-slate-200">"{selectedPin.translation.translatedText}"</span>
              </p>
            )}
            <div className="text-[11px] text-slate-400 pt-1">
              Assigned Nodal Officer: <span className="text-slate-200 font-semibold">{selectedPin.department.nodalOfficer}</span> ({selectedPin.department.name})
            </div>
          </div>

          <button
            onClick={() => setSelectedPin(null)}
            className="p-1 rounded bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
}
