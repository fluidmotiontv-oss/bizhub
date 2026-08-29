import React, { useState } from 'react';
import { X, Send, Sparkles, CheckCircle2, Image as ImageIcon, MapPin, Phone, Mail, Globe, Clock, User, Coffee, Info } from 'lucide-react';
import { Category, NewListingFormData } from '../types';

interface AdSubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: NewListingFormData) => void;
}

const PRESET_IMAGES = [
  { label: 'Coffee Cart / Bakery', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80' },
  { label: 'Art Gallery & Studio', url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80' },
  { label: 'Ceramics & Pottery', url: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80' },
  { label: 'Trades & Building', url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80' },
  { label: 'Food Truck & Seafood', url: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80' },
  { label: 'Sunset Beach & Surf', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80' }
];

export const AdSubmissionModal: React.FC<AdSubmissionModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState<NewListingFormData>({
    title: '',
    operatorName: '',
    category: 'Pop-Ups & Coffee',
    description: '',
    locationSpot: 'Sunset Beach Carpark',
    operatingDays: 'Fri - Sun: 8:00 AM - 3:00 PM',
    phone: '',
    email: '',
    whatsapp: '',
    website: '',
    socials: '',
    imageUrl: PRESET_IMAGES[0].url,
    isPopUp: true
  });

  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.operatorName || !formData.description) return;

    onSubmit(formData);
    setIsSuccess(true);

    setTimeout(() => {
      setIsSuccess(false);
      onClose();
      setFormData({
        title: '',
        operatorName: '',
        category: 'Pop-Ups & Coffee',
        description: '',
        locationSpot: 'Sunset Beach Carpark',
        operatingDays: 'Fri - Sun: 8:00 AM - 3:00 PM',
        phone: '',
        email: '',
        whatsapp: '',
        website: '',
        socials: '',
        imageUrl: PRESET_IMAGES[0].url,
        isPopUp: true
      });
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 my-8">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-teal-900 to-slate-900 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-widest mb-1">
            <Sparkles className="w-4 h-4" /> Local Ad & Business Triage
          </div>
          <h2 className="text-2xl font-bold font-serif text-white">
            Submit Your Business or Notice
          </h2>
          <p className="text-xs text-teal-100 mt-1">
            Free listing for local pop-ups, mobile carts, artisans, trades, and community events around Port Waikato.
          </p>
        </div>

        {/* Success Confirmation Banner Overlay */}
        {isSuccess ? (
          <div className="p-10 text-center space-y-4 bg-emerald-50 my-6">
            <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-emerald-950 font-serif">
              Listing Submitted for Triage & Review!
            </h3>
            <p className="text-sm text-emerald-800 max-w-md mx-auto">
              Thank you! Your advertisement has been posted to the Port Waikato Community Triage queue and is now visible on the live board.
            </p>
          </div>
        ) : (
          /* Submission Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto bg-slate-50">
            
            {/* Category & Pop-Up Switch */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm font-semibold focus:ring-2 focus:ring-teal-500"
                  required
                >
                  <option value="Pop-Ups & Coffee">Pop-Ups & Coffee Carts</option>
                  <option value="Art & Galleries">Art & Galleries (Art at the Port)</option>
                  <option value="Services & Trades">Services & Local Trades</option>
                  <option value="Community Notice">Community Notice / Event</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Is this a Mobile / Seasonal Pop-Up?
                </label>
                <div className="flex items-center gap-4 pt-1">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-800 cursor-pointer">
                    <input
                      type="radio"
                      checked={formData.isPopUp}
                      onChange={() => setFormData({ ...formData, isPopUp: true })}
                      className="text-teal-600 focus:ring-teal-500"
                    />
                    <span>Yes (Mobile Pop-Up)</span>
                  </label>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-800 cursor-pointer">
                    <input
                      type="radio"
                      checked={!formData.isPopUp}
                      onChange={() => setFormData({ ...formData, isPopUp: false })}
                      className="text-teal-600 focus:ring-teal-500"
                    />
                    <span>No (Fixed Location)</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Title & Operator Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Business or Notice Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Sunset Coffee Van, Dune Handyman"
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Contact Person / Operator Name *
                </label>
                <input
                  type="text"
                  value={formData.operatorName}
                  onChange={(e) => setFormData({ ...formData, operatorName: e.target.value })}
                  placeholder="e.g. Liam Miller & Whānau"
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>
            </div>

            {/* Location Spot & Hours */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Location Spot / Address *
                </label>
                <input
                  type="text"
                  value={formData.locationSpot}
                  onChange={(e) => setFormData({ ...formData, locationSpot: e.target.value })}
                  placeholder="e.g. Sunset Beach Carpark, Brasell Woolshed, Mobile"
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                  Operating Days & Hours *
                </label>
                <input
                  type="text"
                  value={formData.operatingDays}
                  onChange={(e) => setFormData({ ...formData, operatingDays: e.target.value })}
                  placeholder="e.g. Fri - Sun: 7:00 AM - 2:00 PM"
                  className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:ring-2 focus:ring-teal-500"
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                Listing Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                placeholder="Describe your products, specials, services, or announcement..."
                className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:ring-2 focus:ring-teal-500"
                required
              />
            </div>

            {/* Phone, WhatsApp, Email */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="021 123 4567"
                  className="w-full p-2 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="info@mybusiness.co.nz"
                  className="w-full p-2 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Website / Socials
                </label>
                <input
                  type="text"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="https://instagram.com/mybrand"
                  className="w-full p-2 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            {/* Cover Photo Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                Choose Cover Photo Preset or Custom URL
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {PRESET_IMAGES.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setFormData({ ...formData, imageUrl: img.url })}
                    className={`relative rounded-xl overflow-hidden h-16 border-2 transition-all ${
                      formData.imageUrl === img.url ? 'border-teal-600 ring-2 ring-teal-500/50 scale-105' : 'border-slate-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
                    <span className="absolute inset-x-0 bottom-0 bg-black/60 text-[9px] text-white truncate p-0.5 text-center">
                      {img.label.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="Or paste custom image URL..."
                className="w-full mt-2 p-2 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {/* Form Footer Buttons */}
            <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-300 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-sm font-bold text-slate-950 bg-teal-400 hover:bg-teal-300 rounded-xl shadow-md transition-all flex items-center gap-2 active:scale-95"
              >
                <Send className="w-4 h-4" /> Submit for Triage Review
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
