import React, { useState } from 'react';
import { Megaphone, ChevronDown, ChevronUp, Bell, Info } from 'lucide-react';
import { BusinessListing } from '../types';

interface CommunityNoticesBannerProps {
  notices: BusinessListing[];
  onSelectListing: (listing: BusinessListing) => void;
}

export const CommunityNoticesBanner: React.FC<CommunityNoticesBannerProps> = ({
  notices,
  onSelectListing
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!notices || notices.length === 0) return null;

  return (
    <div className="bg-amber-500/10 border-y border-amber-500/20 text-slate-800 py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="p-2 bg-amber-500 text-slate-950 rounded-lg shrink-0 font-bold shadow-sm">
            <Bell className="w-4 h-4 animate-bounce" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded">
                Local Notice Board
              </span>
              <span className="text-xs text-slate-600 font-medium">
                {notices.length} Active Announcement{notices.length > 1 ? 's' : ''}
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-900 mt-0.5 line-clamp-1">
              {notices[0].title} — <span className="text-slate-700 font-normal">{notices[0].operatingDays} ({notices[0].locationSpot})</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
          <button
            onClick={() => onSelectListing(notices[0])}
            className="text-xs font-bold text-amber-900 hover:text-amber-950 bg-amber-200/80 hover:bg-amber-300 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
          >
            <Info className="w-3.5 h-3.5" /> Read Full Notice
          </button>
          {notices.length > 1 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white/80 border border-slate-200 px-2.5 py-1.5 rounded-lg transition-colors flex items-center gap-1"
            >
              <span>{isExpanded ? 'Hide All' : `+${notices.length - 1} More`}</span>
              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Expanded list of notices */}
      {isExpanded && notices.length > 1 && (
        <div className="max-w-7xl mx-auto mt-3 pt-3 border-t border-amber-200/60 grid grid-cols-1 md:grid-cols-2 gap-3 animate-fade-in">
          {notices.slice(1).map((notice) => (
            <div
              key={notice.id}
              onClick={() => onSelectListing(notice)}
              className="p-3 bg-white/90 border border-amber-200/80 rounded-xl hover:shadow-md transition-all cursor-pointer flex justify-between items-center group"
            >
              <div>
                <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wide bg-amber-100 px-2 py-0.5 rounded">
                  {notice.badgeTag || 'Community'}
                </span>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-amber-800 transition-colors mt-1">
                  {notice.title}
                </h4>
                <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{notice.description}</p>
              </div>
              <span className="text-xs font-medium text-amber-700 bg-amber-50 px-2 py-1 rounded shrink-0 ml-2">
                View
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
