import React, { useState } from 'react';
import { X, ShieldCheck, Flag, CheckCircle2, Send, AlertTriangle } from 'lucide-react';
import { BusinessListing, ClaimReportFormData } from '../types';

interface ClaimReportModalProps {
  listing: BusinessListing | null;
  isOpen: boolean;
  onClose: () => void;
  initialAction: 'claim' | 'report';
  onSubmitClaimReport: (data: ClaimReportFormData) => void;
}

export const ClaimReportModal: React.FC<ClaimReportModalProps> = ({
  listing,
  isOpen,
  onClose,
  initialAction,
  onSubmitClaimReport,
}) => {
  const [actionType, setActionType] = useState<'claim' | 'report'>(initialAction);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !listing) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !details) return;

    onSubmitClaimReport({
      listingId: listing.id,
      type: actionType,
      fullName,
      email,
      phone,
      reasonOrDetails: details,
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setFullName('');
      setEmail('');
      setPhone('');
      setDetails('');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-1">
            {actionType === 'claim' ? <ShieldCheck className="w-4 h-4 text-teal-400" /> : <Flag className="w-4 h-4 text-rose-400" />}
            Port Waikato Listing Moderation
          </div>
          <h2 className="text-xl font-bold font-serif text-white">
            {actionType === 'claim' ? 'Claim Business Ownership' : 'Report or Suggest Correction'}
          </h2>
          <p className="text-xs text-slate-300 mt-1 line-clamp-1">
            Target Listing: <strong className="text-white">{listing.title}</strong>
          </p>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-3 bg-emerald-50">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto animate-bounce" />
            <h3 className="text-xl font-bold text-emerald-900 font-serif">
              Request Sent for Triage Moderation!
            </h3>
            <p className="text-xs text-emerald-700">
              Our community moderators have received your request for <strong>{listing.title}</strong>. We will review and update the listing shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 bg-slate-50">
            
            {/* Toggle Claim vs Report */}
            <div className="flex rounded-xl bg-slate-200 p-1 border border-slate-300">
              <button
                type="button"
                onClick={() => setActionType('claim')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                  actionType === 'claim' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-teal-600" />
                <span>I Am The Business Owner</span>
              </button>
              <button
                type="button"
                onClick={() => setActionType('report')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                  actionType === 'report' ? 'bg-white text-rose-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Flag className="w-4 h-4 text-rose-600" />
                <span>Report Outdated / Incorrect Info</span>
              </button>
            </div>

            {/* Input Fields */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Aroha Miller"
                className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:ring-2 focus:ring-teal-500"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@domain.co.nz"
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Phone / Mobile
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="021 987 6543"
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                {actionType === 'claim' ? 'Proof of Ownership or Update Request Details *' : 'Reason / Corrected Information *'}
              </label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={3}
                placeholder={
                  actionType === 'claim'
                    ? 'e.g. "I am the owner. Please verify my listing and update our winter opening hours to 8 AM - 1 PM on weekends."'
                    : 'e.g. "This coffee truck is now parked at Sunset Beach on Saturdays instead of Fridays."'
                }
                className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:ring-2 focus:ring-teal-500"
                required
              />
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-300 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-md transition-colors flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5 text-teal-400" /> Submit Moderation Request
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
