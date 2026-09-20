import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Upload, Sparkles, CheckCircle2, Image as ImageIcon, MapPin, 
  Phone, Mail, Globe, MessageSquare, Clock, ShieldCheck, Wifi, 
  Eye, Tag, AlertCircle, Trash2, Camera, Download, QrCode, RefreshCw 
} from 'lucide-react';
import { BusinessListing, Category, OwnerReplaceFormData } from '../types';

interface OwnerInfoReplacerModalProps {
  listing: BusinessListing | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveReplace: (updatedListing: BusinessListing) => void;
}

const PRESET_STOCK_IMAGES = [
  { label: 'Espresso Cart', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80' },
  { label: 'Art Gallery', url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80' },
  { label: 'Ceramics Pottery', url: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=800&q=80' },
  { label: 'Handyman Trades', url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80' },
  { label: 'Fresh Seafood', url: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80' },
  { label: 'Sunset Beach Dunes', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80' },
  { label: 'Holiday Bach & Camp', url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80' },
  { label: 'General Store & Cafe', url: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=800&q=80' }
];

const PRESET_SPOTS = [
  'Sunset Beach Carpark, Marine Parade',
  'Brasell Woolshed, Centreway Road',
  'Waikato River Wharf Reserve',
  'Centreway Road (Town Center)',
  '14 Maunsell Road Artisan Enclave',
  'Cobourne Reserve & Sand Dunes',
  'Mobile Service - All Port Waikato'
];

const PRESET_HOURS = [
  'Fri - Sun: 6:30 AM - 3:00 PM',
  'Sat & Sun: 10:00 AM - 4:00 PM',
  'Mon - Fri: 7:30 AM - 5:30 PM',
  'Thu - Sun: 11:30 AM - 7:00 PM',
  'Mon - Sun: 7:00 AM - 7:00 PM (Daily)',
  'Weekends & Public Holidays Only'
];

export const OwnerInfoReplacerModal: React.FC<OwnerInfoReplacerModalProps> = ({
  listing,
  isOpen,
  onClose,
  onSaveReplace
}) => {
  const [formData, setFormData] = useState<OwnerReplaceFormData>({
    listingId: '',
    title: '',
    operatorName: '',
    category: 'Pop-Ups & Coffee',
    description: '',
    locationSpot: '',
    operatingDays: '',
    phone: '',
    email: '',
    whatsapp: '',
    website: '',
    socials: '',
    imageUrl: '',
    galleryImages: [],
    isPopUp: true,
    isOpenToday: true,
    badgeTag: '',
    sovereignIspNodeHosted: false,
    sovereignIspSsid: ''
  });

  const [activeTab, setActiveTab] = useState<'details' | 'photos' | 'preview' | 'qr'>('details');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync initial state when modal opens
  useEffect(() => {
    if (listing) {
      setFormData({
        listingId: listing.id,
        title: listing.title || '',
        operatorName: listing.operatorName || '',
        category: listing.category || 'Pop-Ups & Coffee',
        description: listing.description || '',
        locationSpot: listing.locationSpot || '',
        operatingDays: listing.operatingDays || '',
        phone: listing.phone || '',
        email: listing.email || '',
        whatsapp: listing.whatsapp || '',
        website: listing.website || '',
        socials: listing.socials || '',
        imageUrl: listing.imageUrl || PRESET_STOCK_IMAGES[0].url,
        galleryImages: listing.galleryImages || [],
        isPopUp: listing.isPopUp ?? true,
        isOpenToday: listing.isOpenToday ?? true,
        badgeTag: listing.badgeTag || (listing.isPlaceholder ? 'Verified Local' : ''),
        sovereignIspNodeHosted: listing.sovereignIspNodeHosted ?? false,
        sovereignIspSsid: listing.sovereignIspSsid || `SovereignISP_${listing.title.replace(/[^a-zA-Z0-9]/g, '')}`
      });
      setIsSaved(false);
    }
  }, [listing, isOpen]);

  if (!isOpen || !listing) return null;

  // Image Upload handler with canvas compression
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, WebP).');
      return;
    }

    setIsUploading(true);
    const reader = new FileReader();

    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Resize to maximum 1200px width/height for fast loading & local storage efficiency
        const maxDimension = 1200;
        let width = img.width;
        let height = img.height;

        if (width > height && width > maxDimension) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else if (height > maxDimension) {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);

          setFormData((prev) => ({
            ...prev,
            imageUrl: compressedDataUrl,
            galleryImages: [compressedDataUrl, ...(prev.galleryImages || []).slice(0, 3)]
          }));

          setIsUploading(false);
          setUploadSuccessMsg('Photo uploaded and optimized successfully! ✨');
          setTimeout(() => setUploadSuccessMsg(null), 3000);
        }
      };
      img.src = event.target?.result as string;
    };

    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.operatorName || !formData.description) return;

    const updated: BusinessListing = {
      ...listing,
      title: formData.title,
      operatorName: formData.operatorName,
      category: formData.category,
      description: formData.description,
      locationSpot: formData.locationSpot,
      operatingDays: formData.operatingDays,
      phone: formData.phone || undefined,
      email: formData.email || undefined,
      whatsapp: formData.whatsapp || undefined,
      website: formData.website || undefined,
      socials: formData.socials || undefined,
      imageUrl: formData.imageUrl,
      galleryImages: formData.galleryImages,
      isPopUp: formData.isPopUp,
      isOpenToday: formData.isOpenToday,
      badgeTag: formData.badgeTag || undefined,
      sovereignIspNodeHosted: formData.sovereignIspNodeHosted,
      sovereignIspSsid: formData.sovereignIspNodeHosted ? formData.sovereignIspSsid : undefined,
      triageStatus: 'approved',
      verifiedOwner: true, // Marked as verified by real owner
      isPlaceholder: false, // Placeholder has been replaced!
      lastUpdatedByOwner: new Date().toISOString()
    };

    onSaveReplace(updated);
    setIsSaved(true);

    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 my-6 flex flex-col max-h-[92vh]">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-950 via-teal-950 to-slate-900 text-white p-5 sm:p-6 relative shrink-0 border-b border-teal-800/40">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-300 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-[11px] font-extrabold tracking-widest text-teal-300 uppercase bg-teal-900/60 px-3 py-0.5 rounded-full border border-teal-700/50">
              <Sparkles className="w-3.5 h-3.5" /> Owner Portal & Info Replacer
            </span>
            {listing.isPlaceholder && (
              <span className="text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full">
                Replacing Placeholder Seed
              </span>
            )}
          </div>

          <h2 className="text-xl sm:text-2xl font-bold font-serif text-white mt-1.5">
            Replace Placeholder Info with Your Real Details
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            Upload your real photos, update your live opening hours, provide direct WhatsApp/Phone contacts, and activate Sovereign ISP mesh networking.
          </p>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-teal-900/40 overflow-x-auto text-xs font-semibold">
            <button
              onClick={() => setActiveTab('details')}
              className={`px-3.5 py-1.5 rounded-xl transition-all ${
                activeTab === 'details'
                  ? 'bg-teal-400 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              1. Business Details & Hours
            </button>
            <button
              onClick={() => setActiveTab('photos')}
              className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'photos'
                  ? 'bg-teal-400 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              2. Upload Real Photos
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'preview'
                  ? 'bg-teal-400 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              3. Live Card Preview
            </button>
            <button
              onClick={() => setActiveTab('qr')}
              className={`px-3.5 py-1.5 rounded-xl transition-all flex items-center gap-1.5 ${
                activeTab === 'qr'
                  ? 'bg-teal-400 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <QrCode className="w-3.5 h-3.5" />
              4. QR Badge / Poster
            </button>
          </div>
        </div>

        {/* Success Banner */}
        {isSaved ? (
          <div className="p-12 text-center space-y-4 bg-emerald-50 my-auto">
            <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/30 animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-emerald-950 font-serif">
              Placeholder Info Successfully Replaced!
            </h3>
            <p className="text-sm text-emerald-800 max-w-md mx-auto">
              Your real business information, uploaded photos, verified badge, and contact channels are now live across the Port Waikato Community Hub.
            </p>
          </div>
        ) : (
          /* Form Content Area */
          <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 bg-slate-50">
            
            {/* TAB 1: DETAILS & HOURS */}
            {activeTab === 'details' && (
              <div className="space-y-5">
                
                {/* Title & Operator */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Your Business or Notice Name *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="e.g. Sunset Beach Espresso Cart"
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm font-semibold focus:ring-2 focus:ring-teal-500 shadow-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Owner / Operator Name(s) *
                    </label>
                    <input
                      type="text"
                      value={formData.operatorName}
                      onChange={(e) => setFormData({ ...formData, operatorName: e.target.value })}
                      placeholder="e.g. Liam & Aroha Miller"
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:ring-2 focus:ring-teal-500 shadow-xs"
                      required
                    />
                  </div>
                </div>

                {/* Category & Status */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      Directory Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm font-semibold focus:ring-2 focus:ring-teal-500 shadow-xs"
                      required
                    >
                      <option value="Pop-Ups & Coffee">Pop-Ups & Coffee Carts</option>
                      <option value="Art & Galleries">Art & Galleries (Art at the Port)</option>
                      <option value="Services & Trades">Services & Local Trades</option>
                      <option value="Community Notice">Community Notice / Notice Board</option>
                    </select>
                  </div>

                  {/* Open Today Toggle */}
                  <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                      Live Open Status
                    </span>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, isOpenToday: !formData.isOpenToday })}
                      className={`mt-2 py-1.5 px-3 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
                        formData.isOpenToday
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{formData.isOpenToday ? 'Open Right Now' : 'Closed Today'}</span>
                    </button>
                  </div>

                  {/* Mobile Pop-Up Toggle */}
                  <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                      Format
                    </span>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, isPopUp: true })}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                          formData.isPopUp ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        Mobile / Pop-Up
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, isPopUp: false })}
                        className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                          !formData.isPopUp ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        Fixed Spot
                      </button>
                    </div>
                  </div>
                </div>

                {/* Location Spot Quick Picker */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Location Spot / Address *
                  </label>
                  <input
                    type="text"
                    value={formData.locationSpot}
                    onChange={(e) => setFormData({ ...formData, locationSpot: e.target.value })}
                    placeholder="e.g. Sunset Beach Carpark, Marine Parade"
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm font-semibold focus:ring-2 focus:ring-teal-500 shadow-xs"
                    required
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="text-[10px] text-slate-400 font-bold self-center mr-1">Quick Picks:</span>
                    {PRESET_SPOTS.map((spot, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setFormData({ ...formData, locationSpot: spot })}
                        className="text-[10px] bg-slate-200/80 hover:bg-teal-100 hover:text-teal-900 text-slate-700 px-2 py-0.5 rounded-md transition-colors"
                      >
                        {spot.split(',')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Operating Days & Hours */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Operating Days & Hours *
                  </label>
                  <input
                    type="text"
                    value={formData.operatingDays}
                    onChange={(e) => setFormData({ ...formData, operatingDays: e.target.value })}
                    placeholder="e.g. Fri - Sun: 6:30 AM - 3:00 PM"
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:ring-2 focus:ring-teal-500 shadow-xs"
                    required
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className="text-[10px] text-slate-400 font-bold self-center mr-1">Presets:</span>
                    {PRESET_HOURS.map((hr, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setFormData({ ...formData, operatingDays: hr })}
                        className="text-[10px] bg-slate-200/80 hover:bg-teal-100 hover:text-teal-900 text-slate-700 px-2 py-0.5 rounded-md transition-colors"
                      >
                        {hr}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Full Description & Products / Services *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    placeholder="Tell locals and visitors about your specials, coffee beans, artisan crafts, or trade services..."
                    className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm focus:ring-2 focus:ring-teal-500 shadow-xs"
                    required
                  />
                </div>

                {/* Direct Contacts: Phone, WhatsApp, Email, Website */}
                <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-3">
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-teal-600" /> Direct Customer Contacts & Links
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Phone / Mobile</label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="021 555 7821"
                        className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">WhatsApp (e.g. 64215557821)</label>
                      <input
                        type="text"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        placeholder="64215557821"
                        className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="hello@mybusiness.co.nz"
                        className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Website or Instagram</label>
                      <input
                        type="text"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        placeholder="https://instagram.com/myhandle"
                        className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Sovereign ISP Mesh Host Checkbox */}
                <div className="p-4 bg-teal-950/10 border border-teal-500/30 rounded-2xl flex items-start gap-3">
                  <div className="p-2 bg-teal-600 text-white rounded-xl mt-0.5">
                    <Wifi className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.sovereignIspNodeHosted}
                        onChange={(e) => setFormData({ ...formData, sovereignIspNodeHosted: e.target.checked })}
                        className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                      />
                      <span className="text-xs font-bold text-slate-900">
                        Host a Sovereign ISP Community Mesh WiFi Node at this Spot
                      </span>
                    </label>
                    <p className="text-[11px] text-slate-600 mt-1">
                      Enables free offline-resilient community WiFi for visitors and syncs local notices when cellular service drops in Port Waikato.
                    </p>
                    {formData.sovereignIspNodeHosted && (
                      <input
                        type="text"
                        value={formData.sovereignIspSsid}
                        onChange={(e) => setFormData({ ...formData, sovereignIspSsid: e.target.value })}
                        placeholder="Node SSID (e.g. SovereignISP_Sunset_Free)"
                        className="mt-2 w-full p-2 bg-white border border-teal-300 rounded-xl text-xs text-slate-900 font-mono"
                      />
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: UPLOAD REAL PHOTOS */}
            {activeTab === 'photos' && (
              <div className="space-y-6">
                
                {/* Upload Action Area */}
                <div className="bg-white p-6 rounded-2xl border-2 border-dashed border-teal-400 text-center space-y-3">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mx-auto shadow-xs">
                    <Upload className="w-6 h-6 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Upload Your Real Business Photo / Logo
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Select JPG, PNG or WebP from your phone or computer. Images are automatically optimized.
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      className="px-5 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md flex items-center gap-1.5"
                    >
                      <Camera className="w-4 h-4" />
                      <span>{isUploading ? 'Optimizing Photo...' : 'Select File / Take Photo'}</span>
                    </button>
                  </div>

                  {uploadSuccessMsg && (
                    <p className="text-xs font-bold text-emerald-700 bg-emerald-50 py-1.5 px-3 rounded-lg inline-block animate-fade-in">
                      {uploadSuccessMsg}
                    </p>
                  )}
                </div>

                {/* Current Active Photo */}
                <div>
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Current Active Main Cover Image
                  </h4>
                  <div className="relative h-48 rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900 group">
                    <img
                      src={formData.imageUrl}
                      alt="Active cover"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                      <span className="text-xs font-bold text-white bg-slate-900/80 px-2.5 py-1 rounded-lg backdrop-blur-md">
                        ✓ Selected Cover Photo
                      </span>
                    </div>
                  </div>
                </div>

                {/* Preset Library Fallback */}
                <div>
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Or Choose from Port Waikato Stock Presets
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {PRESET_STOCK_IMAGES.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setFormData({ ...formData, imageUrl: preset.url })}
                        className={`relative h-20 rounded-xl overflow-hidden border-2 transition-all group ${
                          formData.imageUrl === preset.url
                            ? 'border-teal-500 ring-2 ring-teal-400/50 scale-102'
                            : 'border-slate-200 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                        <span className="absolute inset-x-0 bottom-0 bg-black/70 text-[10px] text-white p-0.5 text-center font-medium truncate">
                          {preset.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 3: LIVE CARD PREVIEW */}
            {activeTab === 'preview' && (
              <div className="space-y-4">
                <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-900 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-teal-700 shrink-0" />
                  <span>This is exactly how your live card will appear on the Port Waikato Community Board:</span>
                </div>

                {/* Mock Card */}
                <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
                  <div className="relative h-44 w-full bg-slate-900">
                    <img
                      src={formData.imageUrl}
                      alt={formData.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-teal-500 text-slate-950 rounded shadow-sm">
                        {formData.category}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-cyan-900/90 text-cyan-200 rounded border border-cyan-700/60 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-cyan-400" /> Verified Owner
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      {formData.isOpenToday ? (
                        <span className="text-[11px] font-bold text-emerald-950 bg-emerald-400 px-2 py-0.5 rounded-full">
                          ● Open Today
                        </span>
                      ) : (
                        <span className="text-[11px] font-medium text-slate-200 bg-slate-900/80 px-2 py-0.5 rounded-full">
                          Closed Today
                        </span>
                      )}
                      {formData.sovereignIspNodeHosted && (
                        <span className="text-[10px] font-bold text-teal-300 bg-teal-950/90 px-2 py-0.5 rounded-full flex items-center gap-1 border border-teal-800">
                          <Wifi className="w-2.5 h-2.5 text-teal-400" /> Sovereign Mesh
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <p className="text-xs text-slate-500 font-medium">By {formData.operatorName || 'Operator'}</p>
                    <h3 className="text-base font-bold text-slate-900 font-serif">{formData.title || 'Untitled Business'}</h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{formData.description}</p>
                    
                    <div className="pt-2 border-t border-slate-100 text-xs text-slate-700 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-teal-600" />
                        <span className="font-semibold">{formData.locationSpot}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{formData.operatingDays}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: QR BADGE & POSTER */}
            {activeTab === 'qr' && (
              <div className="space-y-4 text-center max-w-md mx-auto">
                <div className="p-6 bg-slate-900 text-white rounded-3xl border border-teal-500/40 shadow-2xl space-y-3">
                  <div className="w-12 h-12 bg-teal-500 text-slate-950 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                    <QrCode className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-bold font-serif text-white">
                    {formData.title || 'Port Waikato Local Business'}
                  </h3>
                  <p className="text-xs text-teal-300">
                    Official Port Waikato Community Verified Table Tent
                  </p>
                  
                  {/* Mock QR graphic */}
                  <div className="w-36 h-36 bg-white p-3 rounded-2xl mx-auto flex items-center justify-center shadow-inner">
                    <div className="w-full h-full border-4 border-slate-900 flex flex-col items-center justify-center p-2 text-slate-900 font-mono text-[9px] text-center font-bold">
                      <span>SCAN TO VIEW</span>
                      <span className="text-[12px] text-teal-600">PORT WAIKATO</span>
                      <span>COMMUNITY HUB</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400">
                    Visitors can scan this at your coffee cart, studio easel, or trade counter to view your live daily specials and connect to Sovereign ISP.
                  </p>
                </div>
              </div>
            )}

            {/* Action Bar */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-300 rounded-xl transition-colors"
              >
                Cancel
              </button>

              <div className="flex items-center gap-2">
                {activeTab !== 'preview' && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('preview')}
                    className="px-4 py-2.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-xl transition-colors flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" /> Preview Card
                  </button>
                )}

                <button
                  type="submit"
                  className="px-6 py-2.5 text-xs font-bold text-slate-950 bg-teal-400 hover:bg-teal-300 rounded-xl shadow-lg transition-all flex items-center gap-2 active:scale-95"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Replace & Publish Live</span>
                </button>
              </div>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
