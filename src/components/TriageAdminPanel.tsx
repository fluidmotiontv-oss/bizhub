import React, { useState } from 'react';
import { Shield, Sparkles, CheckCircle, Trash2, RefreshCw, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { BusinessListing } from '../types';

interface TriageAdminPanelProps {
  pendingListings: BusinessListing[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onResetSeedData: () => void;
}

export const TriageAdminPanel: React.FC<TriageAdminPanelProps> = ({
  pendingListings,
  onApprove,
  onReject,
  onResetSeedData,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-slate-900 border-t border-slate-800 text-white py-4 px-4 sm:px-6 lg:px-8 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        
        <div className="flex items-center gap-3">
          <div className="p-2 bg-teal-500/20 text-teal-400 rounded-xl border border-teal-500/30">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">
                Community Moderator Hub
              </span>
              <span className="text-xs bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700">
                Triage Status
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-200 mt-0.5">
              {pendingListings.length > 0
                ? `${pendingListings.length} new advertisement submission(s) queued for triage`
                : 'All community listings verified and active.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-center">
          <button
            onClick={onResetSeedData}
            className="text-xs font-semibold text-slate-400 hover:text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
            title="Reset listings to default seed data"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>

          {pendingListings.length > 0 && (
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-xs font-bold text-slate-950 bg-teal-400 hover:bg-teal-300 px-3.5 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <span>Review Triage Queue ({pendingListings.length})</span>
              {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>

      {/* Triage Queue List Drawer */}
      {isOpen && pendingListings.length > 0 && (
        <div className="max-w-7xl mx-auto mt-4 pt-4 border-t border-slate-800 space-y-3 animate-fade-in">
          <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400 flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> Pending Submissions Needing Approval
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {pendingListings.map((listing) => (
              <div
                key={listing.id}
                className="p-4 bg-slate-800/90 border border-slate-700 rounded-xl flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-950 text-teal-300 border border-teal-800 px-2 py-0.5 rounded">
                      {listing.category}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Submitted: {listing.createdAt}
                    </span>
                  </div>

                  <h5 className="text-base font-bold text-white mt-1">
                    {listing.title}
                  </h5>
                  <p className="text-xs text-slate-300 font-medium">By {listing.operatorName}</p>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2">{listing.description}</p>
                  
                  <div className="mt-2 text-xs text-slate-300 space-y-1 bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                    <p><strong>Spot:</strong> {listing.locationSpot}</p>
                    <p><strong>Days:</strong> {listing.operatingDays}</p>
                    {listing.phone && <p><strong>Phone:</strong> {listing.phone}</p>}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-700 flex items-center justify-end gap-2">
                  <button
                    onClick={() => onReject(listing.id)}
                    className="px-3 py-1.5 bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-800/60 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Reject
                  </button>

                  <button
                    onClick={() => onApprove(listing.id)}
                    className="px-4 py-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors shadow-sm"
                  >
                    <CheckCircle className="w-3.5 h-3.5" /> Approve & Publish
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
