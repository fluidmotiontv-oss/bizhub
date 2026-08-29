import React, { useState } from 'react';
import { MapPin, Navigation, Coffee, Palette, Wrench, Megaphone, Waves, Check, X } from 'lucide-react';
import { PORT_WAIKATO_SPOTS } from '../data/portWaikatoInfo';
import { BusinessListing } from '../types';

interface InteractiveMapProps {
  listings: BusinessListing[];
  onSelectListing: (listing: BusinessListing) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ listings, onSelectListing }) => {
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>('spot-sunset-beach');

  const selectedSpot = PORT_WAIKATO_SPOTS.find((s) => s.id === selectedSpotId);

  // Find listings corresponding to the selected spot
  const spotListings = listings.filter((l) => {
    if (!selectedSpot) return false;
    const spotNameLower = selectedSpot.name.toLowerCase();
    const locLower = l.locationSpot.toLowerCase();
    
    if (selectedSpot.id === 'spot-sunset-beach' && (locLower.includes('sunset') || locLower.includes('ocean view'))) return true;
    if (selectedSpot.id === 'spot-brasell-woolshed' && (locLower.includes('woolshed') || locLower.includes('brasell'))) return true;
    if (selectedSpot.id === 'spot-wharf-reserve' && (locLower.includes('wharf') || locLower.includes('river'))) return true;
    if (selectedSpot.id === 'spot-town-center' && (locLower.includes('centreway') || locLower.includes('town') || locLower.includes('store'))) return true;
    if (selectedSpot.id === 'spot-maunsell-rd' && locLower.includes('maunsell')) return true;
    if (selectedSpot.id === 'spot-cobourne-reserve' && locLower.includes('cobourne')) return true;

    return false;
  });

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden text-white shadow-xl">
      {/* Map Header */}
      <div className="p-4 sm:p-6 bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 border-b border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs text-teal-400 font-extrabold uppercase tracking-widest">
            <Navigation className="w-4 h-4" /> Port Waikato Interactive Local Map
          </div>
          <h2 className="text-xl font-bold font-serif text-white mt-0.5">
            Key Spots & Mobile Business Locations
          </h2>
        </div>
        <div className="text-xs text-slate-400 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
          Click any pinpoint on the map to filter local vendors
        </div>
      </div>

      {/* Main Map Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 min-h-[480px]">
        
        {/* SVG Coastal Vector Canvas */}
        <div className="lg:col-span-2 relative bg-slate-950 min-h-[380px] p-4 flex items-center justify-center overflow-hidden group">
          
          {/* Coastal Map Illustration Background */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#0ea5e9_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          {/* Custom Ocean & River Mouth Graphic */}
          <svg className="absolute inset-0 w-full h-full text-slate-800" viewBox="0 0 100 100" preserveAspectRatio="none">
            {/* Ocean West Coast */}
            <path d="M 0 0 L 25 0 Q 30 50 15 100 L 0 100 Z" fill="#0369a1" fillOpacity="0.3" />
            {/* Waikato River Estuary Mouth */}
            <path d="M 15 100 Q 40 70 80 30 Q 90 20 100 15 L 100 0 L 25 0 Q 30 50 15 100 Z" fill="#0284c7" fillOpacity="0.25" />
            {/* Sand Dunes Coastline */}
            <path d="M 25 0 Q 30 50 15 100 L 35 100 Q 42 55 35 0 Z" fill="#d97706" fillOpacity="0.15" />
            {/* Port Waikato Main Road (Centreway & Maunsell) */}
            <path d="M 22 40 L 42 30 L 62 50 L 74 28 L 90 20" stroke="#f59e0b" strokeWidth="0.8" strokeDasharray="1.5 1" fill="none" />
          </svg>

          {/* Map Overlay Labels */}
          <div className="absolute top-4 left-4 text-[10px] uppercase tracking-widest text-cyan-400 font-extrabold bg-slate-900/80 px-2 py-1 rounded border border-cyan-900">
            Tasman Sea (West Coast Waves)
          </div>
          <div className="absolute top-4 right-4 text-[10px] uppercase tracking-widest text-teal-400 font-extrabold bg-slate-900/80 px-2 py-1 rounded border border-teal-900">
            Waikato River Mouth
          </div>

          {/* Interactive Spot Markers */}
          {PORT_WAIKATO_SPOTS.map((spot) => {
            const isSelected = selectedSpotId === spot.id;
            return (
              <button
                key={spot.id}
                onClick={() => setSelectedSpotId(spot.id)}
                style={{ top: `${spot.yPercentage}%`, left: `${spot.xPercentage}%` }}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 z-20 group/marker ${
                  isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                }`}
              >
                <div className="relative flex flex-col items-center">
                  {/* Pulse Ring if selected */}
                  {isSelected && (
                    <span className="absolute -inset-2 rounded-full bg-teal-400/40 animate-ping"></span>
                  )}

                  {/* Pinhead Icon */}
                  <div className={`p-2.5 rounded-full shadow-lg border transition-all ${
                    isSelected 
                      ? 'bg-teal-400 text-slate-950 border-white shadow-teal-500/50 scale-110' 
                      : 'bg-slate-900 text-teal-300 border-teal-500/50 hover:bg-teal-900'
                  }`}>
                    <MapPin className="w-5 h-5" />
                  </div>

                  {/* Name Label */}
                  <span className={`mt-1 text-[10px] font-bold px-2 py-0.5 rounded shadow-md whitespace-nowrap border transition-colors ${
                    isSelected
                      ? 'bg-teal-400 text-slate-950 border-white font-extrabold'
                      : 'bg-slate-900/90 text-slate-200 border-slate-700'
                  }`}>
                    {spot.name.split(' ')[0]} {spot.name.split(' ')[1] || ''}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Spot Detail Sidebar Panel */}
        <div className="p-5 bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col justify-between">
          {selectedSpot ? (
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-400 bg-teal-950 px-2.5 py-1 rounded border border-teal-800">
                  {selectedSpot.category}
                </span>
                <h3 className="text-xl font-bold font-serif text-white mt-2">
                  {selectedSpot.name}
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {selectedSpot.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">
                  Listings at this Spot ({spotListings.length})
                </h4>

                {spotListings.length > 0 ? (
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {spotListings.map((listing) => (
                      <div
                        key={listing.id}
                        onClick={() => onSelectListing(listing)}
                        className="p-2.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-all cursor-pointer flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={listing.imageUrl}
                            alt={listing.title}
                            className="w-10 h-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <h5 className="text-xs font-bold text-white group-hover:text-teal-300 transition-colors truncate">
                              {listing.title}
                            </h5>
                            <p className="text-[10px] text-slate-400 truncate">
                              {listing.operatingDays}
                            </p>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-teal-400 bg-teal-950 px-2 py-1 rounded border border-teal-800/60 shrink-0">
                          View
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 bg-slate-800/40 rounded-xl border border-slate-800 text-center">
                    <p className="text-xs text-slate-400">No active pop-ups currently listed at this exact spot.</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500 text-xs">
              Select a spot on the map to see details.
            </div>
          )}

          <div className="pt-4 mt-4 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Port Waikato Geo Hub</span>
            <span className="text-teal-400 font-semibold">6 Main Local Points</span>
          </div>
        </div>

      </div>
    </div>
  );
};
