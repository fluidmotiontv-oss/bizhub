import React, { useState } from 'react';
import { 
  MapPin, Clock, Phone, Mail, Globe, MessageSquare, 
  Flag, ShieldCheck, Heart, Share2, Sparkles, Check, ChevronRight, AlertTriangle,
  Upload, Wifi, RefreshCw
} from 'lucide-react';
import { BusinessListing } from '../types';

interface ListingCardProps {
  listing: BusinessListing;
  onSelect: (listing: BusinessListing) => void;
  onClaimOrReport: (listing: BusinessListing, actionType: 'claim' | 'report') => void;
  onReplaceInfo?: (listing: BusinessListing) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  viewMode?: 'grid' | 'list';
}

export const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  onSelect,
  onClaimOrReport,
  onReplaceInfo,
  isFavorite,
  onToggleFavorite,
  viewMode = 'grid'
}) => {
  const [copied, setCopied] = useState(false);

  // Category Color Badges
  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'Pop-Ups & Coffee':
        return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'Art & Galleries':
        return 'bg-amber-100 text-amber-900 border-amber-200';
      case 'Services & Trades':
        return 'bg-slate-100 text-slate-800 border-slate-200';
      case 'Community Notice':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareText = `${listing.title} at ${listing.locationSpot} (${listing.operatingDays}) - Port Waikato Hub`;
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (viewMode === 'list') {
    return (
      <div 
        onClick={() => onSelect(listing)}
        className="bg-white rounded-xl border border-slate-200 hover:border-teal-400 p-4 transition-all hover:shadow-md cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
      >
        <div className="flex items-center gap-4">
          <img 
            src={listing.imageUrl} 
            alt={listing.title} 
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover shrink-0 border border-slate-200"
          />
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-[10px] font-extrabold uppercase tracking-wide px-2 py-0.5 rounded border ${getCategoryBadgeClass(listing.category)}`}>
                {listing.category}
              </span>
              {listing.isOpenToday ? (
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Open Today
                </span>
              ) : (
                <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                  Closed Today
                </span>
              )}
              {listing.sovereignIspNodeHosted && (
                <span className="text-[10px] font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200 flex items-center gap-1">
                  <Wifi className="w-2.5 h-2.5 text-teal-600" /> Sovereign Mesh
                </span>
              )}
              {listing.isPlaceholder && (
                <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  Placeholder
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors mt-1">
              {listing.title}
            </h3>
            <p className="text-xs text-slate-500 font-medium">By {listing.operatorName}</p>
            <div className="flex items-center gap-3 text-xs text-slate-600 mt-1">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-teal-600" /> {listing.locationSpot}</span>
              <span className="hidden md:inline">•</span>
              <span className="hidden md:flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-400" /> {listing.operatingDays}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          {onReplaceInfo && (
            <button
              onClick={(e) => { e.stopPropagation(); onReplaceInfo(listing); }}
              className="px-2.5 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
            >
              <Upload className="w-3.5 h-3.5 text-teal-600" />
              <span>Replace Info</span>
            </button>
          )}
          <button
            onClick={(e) => { e.stopPropagation(); onToggleFavorite(listing.id); }}
            className={`p-2 rounded-lg border transition-colors ${isFavorite ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-slate-50 text-slate-400 hover:text-slate-600 border-slate-200'}`}
            title="Favorite"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-600' : ''}`} />
          </button>
          <button
            onClick={handleShare}
            className="p-2 bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg transition-colors"
            title="Share"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
          </button>
          <span className="text-xs font-bold text-teal-700 group-hover:translate-x-1 transition-transform flex items-center gap-0.5 pl-2">
            View Details <ChevronRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    );
  }

  // Grid Card View
  return (
    <div 
      onClick={() => onSelect(listing)}
      className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-teal-300 transition-all duration-300 flex flex-col overflow-hidden group cursor-pointer relative"
    >
      {/* Card Header Image */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        <img 
          src={listing.imageUrl} 
          alt={listing.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20"></div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg backdrop-blur-md border shadow-xs ${getCategoryBadgeClass(listing.category)}`}>
              {listing.category}
            </span>
            {listing.sovereignIspNodeHosted && (
              <span className="text-[10px] font-bold text-teal-200 bg-teal-950/85 backdrop-blur-md px-2 py-0.5 rounded-lg border border-teal-700/60 flex items-center gap-1 shadow-xs">
                <Wifi className="w-3 h-3 text-teal-400" /> Mesh Node
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={(e) => { e.stopPropagation(); onToggleFavorite(listing.id); }}
              className={`p-2 rounded-xl backdrop-blur-md border transition-all ${
                isFavorite 
                  ? 'bg-rose-500 text-white border-rose-400 shadow-md' 
                  : 'bg-slate-900/60 hover:bg-slate-900/80 text-white border-white/20'
              }`}
              title="Bookmark / Favorite"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
            </button>
          </div>
        </div>

        {/* Bottom Image Overlay Labels */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {listing.isOpenToday ? (
              <span className="text-xs font-bold text-emerald-950 bg-emerald-400 px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-950 animate-ping"></span> Open Today
              </span>
            ) : (
              <span className="text-xs font-medium text-slate-200 bg-slate-900/80 backdrop-blur-md px-2.5 py-0.5 rounded-full">
                Closed Today
              </span>
            )}

            {listing.verifiedOwner && (
              <span className="text-xs font-medium text-cyan-200 bg-cyan-950/80 backdrop-blur-md px-2 py-0.5 rounded-full flex items-center gap-1 border border-cyan-800/60" title="Verified Local Operator">
                <ShieldCheck className="w-3 h-3 text-cyan-400" /> Verified
              </span>
            )}
          </div>

          {listing.isPlaceholder ? (
            <span className="text-[10px] font-bold text-amber-950 bg-amber-400 px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
              Placeholder Info
            </span>
          ) : listing.badgeTag ? (
            <span className="text-[10px] font-bold text-slate-900 bg-amber-300 px-2 py-0.5 rounded-full uppercase tracking-wider">
              {listing.badgeTag}
            </span>
          ) : null}
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-1">
            <span>By {listing.operatorName}</span>
            {listing.isPopUp && (
              <span className="text-teal-700 font-semibold bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
                Mobile / Pop-Up
              </span>
            )}
          </div>

          <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors line-clamp-1 font-serif">
            {listing.title}
          </h3>

          <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
            {listing.description}
          </p>

          {/* Location & Hours */}
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-700">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <span className="font-semibold text-slate-800 line-clamp-1">{listing.locationSpot}</span>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <span className="text-slate-600 font-medium line-clamp-1">{listing.operatingDays}</span>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="pt-3 border-t border-slate-100 space-y-2">
          
          {/* Quick Owner Replace Trigger Banner */}
          {onReplaceInfo && (
            <button
              onClick={(e) => { e.stopPropagation(); onReplaceInfo(listing); }}
              className="w-full py-1.5 px-3 bg-teal-50 hover:bg-teal-100 border border-teal-200/80 rounded-xl text-teal-950 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-2xs"
            >
              <Upload className="w-3.5 h-3.5 text-teal-700" />
              <span>{listing.isPlaceholder ? '⚡ Owner? Replace Placeholder Info' : 'Edit Listing & Upload Photos'}</span>
            </button>
          )}

          <div className="flex items-center justify-between gap-2 pt-1">
            {/* Quick Contact Icons */}
            <div className="flex items-center gap-1.5">
              {listing.phone && (
                <a
                  href={`tel:${listing.phone}`}
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-700 rounded-lg transition-colors"
                  title={`Call ${listing.phone}`}
                >
                  <Phone className="w-3.5 h-3.5" />
                </a>
              )}

              {listing.whatsapp && (
                <a
                  href={`https://wa.me/${listing.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 rounded-lg transition-colors"
                  title="WhatsApp Message"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                </a>
              )}

              {listing.email && (
                <a
                  href={`mailto:${listing.email}`}
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 rounded-lg transition-colors"
                  title="Send Email"
                >
                  <Mail className="w-3.5 h-3.5" />
                </a>
              )}

              {listing.website && (
                <a
                  href={listing.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                  title="Visit Website/Social"
                >
                  <Globe className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {/* Claim / Report & Share Button */}
            <div className="flex items-center gap-1">
              <button
                onClick={handleShare}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                title="Copy details"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={(e) => { e.stopPropagation(); onClaimOrReport(listing, 'claim'); }}
                className="text-[11px] font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-100 px-2 py-1 rounded-lg transition-colors flex items-center gap-1"
                title="Claim or Report Listing"
              >
                <Flag className="w-3 h-3 text-slate-400" /> Claim
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
