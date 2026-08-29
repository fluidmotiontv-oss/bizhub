import React from 'react';
import { Waves, Thermometer, Wind, ShieldAlert, X, Sun, Compass } from 'lucide-react';
import { CURRENT_PORT_WAIKATO_WEATHER } from '../data/portWaikatoInfo';

interface TideSurfModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TideSurfModal: React.FC<TideSurfModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-900 via-teal-800 to-slate-900 p-6 text-white">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-cyan-200 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-cyan-300 text-xs font-semibold tracking-wider uppercase mb-1">
            <Waves className="w-4 h-4" /> Port Waikato Coastal Live Feed
          </div>
          <h2 className="text-2xl font-bold font-serif text-white">
            Sunset Beach & River Mouth Swell
          </h2>
          <p className="text-sm text-cyan-100 mt-1">
            Real-time conditions, tide charts & ocean safety for Port Waikato.
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto bg-slate-50">
          {/* Main Weather Metric Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
              <div className="p-2.5 bg-amber-50 text-amber-600 rounded-lg">
                <Sun className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Temperature</p>
                <p className="text-xl font-bold text-slate-800">{CURRENT_PORT_WAIKATO_WEATHER.tempC}°C</p>
                <p className="text-xs text-slate-500">{CURRENT_PORT_WAIKATO_WEATHER.condition}</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
              <div className="p-2.5 bg-cyan-50 text-cyan-600 rounded-lg">
                <Waves className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Surf Swell</p>
                <p className="text-base font-bold text-slate-800">{CURRENT_PORT_WAIKATO_WEATHER.surfSwell.split('@')[0]}</p>
                <p className="text-xs text-slate-500">Sunset Beach Barrels</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
              <div className="p-2.5 bg-teal-50 text-teal-600 rounded-lg">
                <Wind className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Wind Direction</p>
                <p className="text-sm font-bold text-slate-800">{CURRENT_PORT_WAIKATO_WEATHER.wind}</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                <Thermometer className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Water Temp</p>
                <p className="text-xl font-bold text-slate-800">{CURRENT_PORT_WAIKATO_WEATHER.waterTempC}°C</p>
                <p className="text-xs text-slate-500">Ocean Coast</p>
              </div>
            </div>
          </div>

          {/* Tide Schedule */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide flex items-center gap-2 mb-3">
              <Compass className="w-4 h-4 text-teal-600" /> Today's Tide Timetable
            </h3>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-3 bg-teal-50/70 border border-teal-100 rounded-lg">
                <p className="text-xs text-teal-700 font-semibold uppercase">High Tide</p>
                <p className="text-lg font-bold text-teal-900 mt-0.5">{CURRENT_PORT_WAIKATO_WEATHER.highTideTime}</p>
                <p className="text-[11px] text-teal-600">Great for Whitebaiting & Wharf Fishing</p>
              </div>
              <div className="p-3 bg-slate-100 border border-slate-200 rounded-lg">
                <p className="text-xs text-slate-600 font-semibold uppercase">Low Tide</p>
                <p className="text-lg font-bold text-slate-900 mt-0.5">{CURRENT_PORT_WAIKATO_WEATHER.lowTideTime}</p>
                <p className="text-[11px] text-slate-500">Best for Beach Walks & Rockpools</p>
              </div>
            </div>
          </div>

          {/* Lifesaving Safety Notice */}
          <div className="bg-amber-50/80 border border-amber-200/80 p-4 rounded-xl flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 space-y-1">
              <p className="font-bold text-amber-950 text-sm">Sunset Beach Patrol & Safety Warning</p>
              <p>
                Strong rip currents and shifting sandbars occur frequently at Sunset Beach. Always swim strictly between the red & yellow patrol flags monitored by Sunset Beach Lifesaving Club.
              </p>
              <p className="font-semibold pt-1 text-amber-800">
                Patrol Status: {CURRENT_PORT_WAIKATO_WEATHER.patrolStatus}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex justify-between items-center">
          <span className="text-xs text-slate-500">
            {CURRENT_PORT_WAIKATO_WEATHER.lastUpdated}
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-900 rounded-lg transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};
