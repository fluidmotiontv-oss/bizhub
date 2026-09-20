import React from 'react';
import { Waves, PlusCircle, Sparkles, MapPin, CheckCircle2, ShieldAlert, Wifi, Upload } from 'lucide-react';
import { CURRENT_PORT_WAIKATO_WEATHER } from '../data/portWaikatoInfo';

interface HeaderHeroProps {
  onOpenTideModal: () => void;
  onOpenSubmitModal: () => void;
  onOpenSovereignIsp: () => void;
  onOpenOwnerPortal: () => void;
  isOpenTodayFilter: boolean;
  onToggleOpenToday: () => void;
  pendingCount: number;
  totalListings: number;
}

export const HeaderHero: React.FC<HeaderHeroProps> = ({
  onOpenTideModal,
  onOpenSubmitModal,
  onOpenSovereignIsp,
  onOpenOwnerPortal,
  isOpenTodayFilter,
  onToggleOpenToday,
  pendingCount,
  totalListings,
}) => {
  return (
    <header className="relative bg-gradient-to-b from-slate-900 via-teal-950 to-slate-900 text-white overflow-hidden shadow-xl border-b border-teal-900/40">
      {/* Background Subtle Coastal Waves Vector Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px]"></div>
      
      {/* Decorative Glow */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 relative z-10">
        
        {/* Top Branding Navigation Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-tr from-teal-600 to-cyan-500 rounded-2xl shadow-lg shadow-teal-900/30 text-white flex items-center justify-center">
              <Waves className="w-7 h-7 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-extrabold tracking-widest text-cyan-400 uppercase bg-teal-900/60 px-2.5 py-0.5 rounded-full border border-teal-700/50">
                  New Zealand • West Coast
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-teal-400" /> Waikato District
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-serif mt-1">
                Port Waikato Community & Business Hub
              </h1>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {/* Sovereign ISP Mesh Trigger */}
            <button
              onClick={onOpenSovereignIsp}
              className="flex items-center gap-2 px-3.5 py-2.5 bg-gradient-to-r from-teal-900/90 to-cyan-900/90 hover:from-teal-800 hover:to-cyan-800 text-teal-200 hover:text-white font-bold text-xs sm:text-sm rounded-xl border border-teal-500/50 shadow-md transition-all active:scale-95"
            >
              <Wifi className="w-4 h-4 text-teal-400 animate-pulse" />
              <span>Sovereign ISP Mesh</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            </button>

            {/* Owner Portal / Replace Info Trigger */}
            <button
              onClick={onOpenOwnerPortal}
              className="flex items-center gap-1.5 px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold text-xs sm:text-sm rounded-xl border border-slate-700 transition-all active:scale-95"
            >
              <Upload className="w-4 h-4 text-teal-400" />
              <span>Owner Replace Info</span>
            </button>

            <button
              onClick={onOpenSubmitModal}
              className="flex items-center gap-2 px-4 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-all duration-200 shadow-lg shadow-teal-500/25 active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Submit Ad</span>
            </button>

            {pendingCount > 0 && (
              <span className="px-3 py-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-xl text-xs font-semibold flex items-center gap-1.5 animate-pulse">
                <Sparkles className="w-3.5 h-3.5" />
                {pendingCount} Ad{pendingCount > 1 ? 's' : ''} Pending
              </span>
            )}
          </div>
        </div>

        {/* Hero Headline & Subtitle */}
        <div className="mt-8 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-serif leading-tight">
            Discover local coffee carts, art studios, pop-ups & town services around the Port.
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            Your single-point directory for mobile vendors at Sunset Beach, local galleries like <span className="text-teal-300 font-normal">Art at the Port</span>, essential trades, and off-grid communication backed by <span className="text-teal-300 font-normal">Port Waikato Sovereign ISP</span>.
          </p>
        </div>

        {/* Quick Status Bar */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
          
          {/* Surf / Weather Badge */}
          <div className="flex items-center gap-2 bg-slate-800/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-700/60 text-xs sm:text-sm text-slate-200 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="font-semibold text-white">{CURRENT_PORT_WAIKATO_WEATHER.tempC}°C</span>
            <span className="text-slate-400">•</span>
            <span className="text-cyan-300 font-medium">{CURRENT_PORT_WAIKATO_WEATHER.condition}</span>
            <span className="hidden lg:inline text-slate-400">•</span>
            <span className="hidden lg:inline text-slate-300">{CURRENT_PORT_WAIKATO_WEATHER.surfSwell.split('@')[0]}</span>
          </div>

          {/* Tide Report Link Badge */}
          <button
            onClick={onOpenTideModal}
            className="flex items-center gap-2 bg-cyan-950/80 hover:bg-cyan-900/90 text-cyan-200 hover:text-white px-3.5 py-2 rounded-xl border border-cyan-800/60 text-xs sm:text-sm font-medium transition-colors shadow-sm"
          >
            <Waves className="w-4 h-4 text-cyan-400" />
            <span>High Tide: <strong className="text-white">{CURRENT_PORT_WAIKATO_WEATHER.highTideTime}</strong></span>
            <span className="text-xs text-cyan-400 underline ml-1">View Full Tide Chart</span>
          </button>

          {/* Sovereign ISP Live Mesh Quick Badge */}
          <button
            onClick={onOpenSovereignIsp}
            className="flex items-center gap-2 bg-teal-950/80 hover:bg-teal-900/90 text-teal-200 hover:text-white px-3.5 py-2 rounded-xl border border-teal-700/60 text-xs sm:text-sm font-semibold transition-colors shadow-sm"
          >
            <Wifi className="w-4 h-4 text-teal-400 animate-pulse" />
            <span>Sovereign ISP: <strong>6 Mesh Nodes Live</strong></span>
            <span className="text-xs text-teal-300 underline ml-0.5">Open Portal</span>
          </button>

          {/* Open Today Toggle Quick Badge */}
          <button
            onClick={onToggleOpenToday}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all border shadow-sm ${
              isOpenTodayFilter
                ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-emerald-500/20'
                : 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border-slate-700/60'
            }`}
          >
            <CheckCircle2 className={`w-4 h-4 ${isOpenTodayFilter ? 'text-slate-950' : 'text-emerald-400'}`} />
            <span>Open Today Quick Filter</span>
            {isOpenTodayFilter && <span className="bg-slate-950/20 px-1.5 py-0.5 rounded text-[10px] uppercase font-extrabold">Active</span>}
          </button>

          {/* SLS Safety Indicator */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-amber-300 bg-amber-950/40 border border-amber-800/40 px-3 py-2 rounded-xl ml-auto">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            <span>Lifesaving Patrol: {CURRENT_PORT_WAIKATO_WEATHER.patrolStatus.split('(')[0]}</span>
          </div>

        </div>

      </div>
    </header>
  );
};
