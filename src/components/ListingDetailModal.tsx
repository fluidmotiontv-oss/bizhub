import React, { useState } from 'react';
import { 
  X, MapPin, Clock, Phone, Mail, Globe, MessageSquare, 
  ShieldCheck, Heart, Share2, Check, Flag, Calendar, User, Sparkles,
  Upload, Wifi
} from 'lucide-react';
import { BusinessListing } from '../types';

interface ListingDetailModalProps {
  listing: BusinessListing | null;
  isOpen: boolean;
  onClose: () => void;
  onClaimOrReport: (listing: BusinessListing, type: 'claim' | 'report') => void;
  onReplaceInfo?: (listing: BusinessListing) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onJumpToMap: (spotName: string) => void;
}

export const ListingDetailModal: React.FC<ListingDetailModalProps> = ({
  listing,
  isOpen,
  onClose,
  onClaimOrReport,
  onReplaceInfo,
  isFavorite,
  onToggleFavorite,
  onJumpToMap,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !listing) return null;

  const handleShare = () => {
    const shareText = `${listing.title} - ${listing.locationSpot} (${listing.operatingDays}) - Port Waikato Community Hub`;
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 my-6">
        
        {/* Cover Header Image */}
        <div className="relative h-64 w-full bg-slate-900">
          <img
            src={listing.imageUrl}
            alt={listing.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-black/30"></div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white bg-slate-900/60 hover:bg-slate-900 p-2.5 rounded-full backdrop-blur-md border border-white/20 transition-colors z-10"
            aria-label="Close detail modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Category & Status Overlay */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-teal-500 text-slate-950 rounded-lg shadow-md">
              {listing.category}
            </span>
            {listing.isOpenToday && (
              <span className="text-xs font-bold text-emerald-950 bg-emerald-400 px-3 py-1 rounded-lg shadow-md">
                Open Today
              </span>
            )}
            {listing.sovereignIspNodeHosted && (
              <span className="text-xs font-bold text-teal-200 bg-teal-950/90 border border-teal-700/80 px-2.5 py-1 rounded-lg shadow-md flex items-center gap-1">
                <Wifi className="w-3.5 h-3.5 text-teal-400" /> Sovereign Mesh
              </span>
            )}
          </div>

          {/* Title Banner */}
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <p className="text-xs text-teal-300 font-semibold uppercase tracking-widest">
              Operator: {listing.operatorName}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-white tracking-tight mt-0.5">
              {listing.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto bg-slate-50">
          
          {/* Owner Quick Replace Notice Banner */}
          {listing.isPlaceholder && onReplaceInfo && (
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between gap-3">
              <div className="text-xs text-amber-900">
                <span className="font-bold">Are you the owner of this business?</span>
                <p className="text-amber-800 text-[11px] mt-0.5">
                  Replace these placeholder details and upload your official photos in 60 seconds.
                </p>
              </div>
              <button
                onClick={() => { onClose(); onReplaceInfo(listing); }}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition-colors shrink-0 flex items-center gap-1"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Replace Info</span>
              </button>
            </div>
          )}

          {/* Quick Info Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs flex items-start gap-3">
              <MapPin className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Spot Location</p>
                <p className="text-sm font-bold text-slate-900">{listing.locationSpot}</p>
                <button
                  onClick={() => { onClose(); onJumpToMap(listing.locationSpot); }}
                  className="text-xs text-teal-700 hover:underline font-semibold mt-0.5 block"
                >
                  Locate on Port Map →
                </button>
              </div>
            </div>

            <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs flex items-start gap-3">
              <Clock className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Operating Days & Hours</p>
                <p className="text-sm font-bold text-slate-900">{listing.operatingDays}</p>
                <p className="text-[11px] text-slate-500">{listing.isPopUp ? 'Mobile Seasonal Pop-Up' : 'Regular Schedule'}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white p-4 rounded-xl border border-slate-200">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              About This Business or Notice
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed font-normal">
              {listing.description}
            </p>
          </div>

          {/* Sovereign Mesh Info if Hosted */}
          {listing.sovereignIspNodeHosted && (
            <div className="p-4 bg-teal-950/10 border border-teal-500/30 rounded-xl flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <Wifi className="w-5 h-5 text-teal-600" />
                <div>
                  <p className="font-bold text-slate-900">Sovereign ISP Community Mesh Node</p>
                  <p className="text-slate-600 text-[11px]">Provides free local community WiFi: <code className="text-teal-700 font-mono">{listing.sovereignIspSsid || 'SovereignISP_Free'}</code></p>
                </div>
              </div>
              <span className="text-[10px] bg-teal-100 text-teal-800 px-2 py-0.5 rounded font-bold">
                Mesh Relay Active
              </span>
            </div>
          )}

          {/* Contact Action Grid */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Direct Contact & Social Links
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {listing.phone && (
                <a
                  href={`tel:${listing.phone}`}
                  className="flex items-center gap-3 p-3 bg-white hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl transition-all text-slate-800 font-semibold text-xs"
                >
                  <Phone className="w-4 h-4 text-teal-600" />
                  <span>Call {listing.phone}</span>
                </a>
              )}

              {listing.whatsapp && (
                <a
                  href={`https://wa.me/${listing.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-xl transition-all text-slate-800 font-semibold text-xs"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  <span>WhatsApp Message</span>
                </a>
              )}

              {listing.email && (
                <a
                  href={`mailto:${listing.email}`}
                  className="flex items-center gap-3 p-3 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-xl transition-all text-slate-800 font-semibold text-xs"
                >
                  <Mail className="w-4 h-4 text-blue-600" />
                  <span>Email {listing.email}</span>
                </a>
              )}

              {listing.website && (
                <a
                  href={listing.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-all text-slate-800 font-semibold text-xs truncate"
                >
                  <Globe className="w-4 h-4 text-slate-600" />
                  <span className="truncate">{listing.website}</span>
                </a>
              )}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(listing.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                isFavorite ? 'bg-rose-50 text-rose-600 border-rose-200' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-600' : ''}`} />
              <span>{isFavorite ? 'Saved' : 'Save'}</span>
            </button>

            <button
              onClick={handleShare}
              className="px-3.5 py-2 bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
              <span>{copied ? 'Copied Link' : 'Share'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {onReplaceInfo && (
              <button
                onClick={() => { onClose(); onReplaceInfo(listing); }}
                className="px-4 py-2 text-xs font-bold text-teal-950 bg-teal-400 hover:bg-teal-300 rounded-xl transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Replace / Edit Info</span>
              </button>
            )}

            <button
              onClick={() => { onClose(); onClaimOrReport(listing, 'claim'); }}
              className="px-4 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <Flag className="w-3.5 h-3.5 text-slate-500" />
              <span>Claim</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
