import React, { useState, useEffect, useMemo } from 'react';
import { 
  Sparkles, Coffee, Palette, Wrench, Megaphone, Heart, 
  Layers, MapPin, AlertCircle, PlusCircle, RefreshCw, CheckCircle2,
  Wifi, Upload, ShieldCheck, ArrowRight
} from 'lucide-react';
import { INITIAL_LISTINGS } from './data/initialListings';
import { BusinessListing, Category, NewListingFormData, ClaimReportFormData, SovereignMeshNode } from './types';

// Components
import { HeaderHero } from './components/HeaderHero';
import { CommunityNoticesBanner } from './components/CommunityNoticesBanner';
import { SearchBarAndFilters } from './components/SearchBarAndFilters';
import { ListingCard } from './components/ListingCard';
import { InteractiveMap } from './components/InteractiveMap';
import { TideSurfModal } from './components/TideSurfModal';
import { AdSubmissionModal } from './components/AdSubmissionModal';
import { ClaimReportModal } from './components/ClaimReportModal';
import { ListingDetailModal } from './components/ListingDetailModal';
import { TriageAdminPanel } from './components/TriageAdminPanel';
import { SovereignIspPortal } from './components/SovereignIspPortal';
import { OwnerInfoReplacerModal } from './components/OwnerInfoReplacerModal';
import { Footer } from './components/Footer';

const STORAGE_KEY_LISTINGS = 'pw_hub_listings_v1';
const STORAGE_KEY_FAVORITES = 'pw_hub_favorites_v1';

export default function App() {
  // Load initial listings from localStorage or fallback to INITIAL_LISTINGS
  const [listings, setListings] = useState<BusinessListing[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LISTINGS);
      return saved ? JSON.parse(saved) : INITIAL_LISTINGS;
    } catch {
      return INITIAL_LISTINGS;
    }
  });

  // Favorites
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_FAVORITES);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [isOpenTodayOnly, setIsOpenTodayOnly] = useState(false);
  const [isPopUpOnly, setIsPopUpOnly] = useState(false);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'map'>('grid');
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'alphabetical'>('featured');

  // Modal States
  const [isTideModalOpen, setIsTideModalOpen] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isSovereignIspOpen, setIsSovereignIspOpen] = useState(false);
  const [isReplaceModalOpen, setIsReplaceModalOpen] = useState(false);
  const [replaceTargetListing, setReplaceTargetListing] = useState<BusinessListing | null>(null);
  const [detailListing, setDetailListing] = useState<BusinessListing | null>(null);
  const [claimReportListing, setClaimReportListing] = useState<{ listing: BusinessListing; action: 'claim' | 'report' } | null>(null);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist listings to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LISTINGS, JSON.stringify(listings));
    } catch (e) {
      console.error('Failed to save listings to localStorage', e);
    }
  }, [listings]);

  // Persist favorites
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to save favorites to localStorage', e);
    }
  }, [favorites]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const updated = exists ? prev.filter((item) => item !== id) : [...prev, id];
      showToast(exists ? 'Removed from saved favorites' : 'Saved to favorites ❤️');
      return updated;
    });
  };

  // Open Replace Modal for a listing
  const handleOpenReplaceModal = (listing: BusinessListing) => {
    setReplaceTargetListing(listing);
    setIsReplaceModalOpen(true);
  };

  // Owner replace saved handler
  const handleSaveReplaceListing = (updatedListing: BusinessListing) => {
    setListings((prev) =>
      prev.map((item) => (item.id === updatedListing.id ? updatedListing : item))
    );
    // Also update detail modal if it's currently open
    if (detailListing && detailListing.id === updatedListing.id) {
      setDetailListing(updatedListing);
    }
    showToast(`Placeholder details replaced! "${updatedListing.title}" is now verified.`);
  };

  // New Ad Submission logic
  const handleAddNewListing = (formData: NewListingFormData) => {
    const newListing: BusinessListing = {
      id: `pw-${Date.now()}`,
      title: formData.title,
      operatorName: formData.operatorName,
      category: formData.category,
      description: formData.description,
      locationSpot: formData.locationSpot,
      operatingDays: formData.operatingDays,
      isPopUp: formData.isPopUp,
      isOpenToday: true,
      phone: formData.phone || undefined,
      email: formData.email || undefined,
      whatsapp: formData.whatsapp || undefined,
      website: formData.website || undefined,
      imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
      badgeTag: 'New Submission',
      triageStatus: 'pending_review',
      verifiedOwner: true,
      isPlaceholder: false,
      createdAt: new Date().toISOString().split('T')[0],
      reportsCount: 0
    };

    setListings((prev) => [newListing, ...prev]);
    showToast('Listing submitted for Triage & Review! It is now visible on the board.');
  };

  // Claim/Report handler
  const handleSubmitClaimReport = (data: ClaimReportFormData) => {
    showToast(`Moderation request submitted for "${data.type === 'claim' ? 'Claim' : 'Report'}"!`);
  };

  // Admin Triage actions
  const handleApproveListing = (id: string) => {
    setListings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, triageStatus: 'approved', verifiedOwner: true } : item))
    );
    showToast('Listing approved and published!');
  };

  const handleRejectListing = (id: string) => {
    setListings((prev) => prev.filter((item) => item.id !== id));
    showToast('Listing removed from board.');
  };

  const handleResetSeedData = () => {
    setListings(INITIAL_LISTINGS);
    localStorage.removeItem(STORAGE_KEY_LISTINGS);
    showToast('Demo listings reset to Port Waikato defaults!');
  };

  // Jump to map handler
  const handleJumpToMap = (spotName: string) => {
    setViewMode('map');
    const el = document.getElementById('map-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filter notices
  const communityNotices = useMemo(() => {
    return listings.filter((l) => l.category === 'Community Notice');
  }, [listings]);

  // Count placeholder listings waiting for owner upload
  const placeholderCount = useMemo(() => {
    return listings.filter((l) => l.isPlaceholder).length;
  }, [listings]);

  // Filtered and Sorted Listings for "The Local Board"
  const filteredListings = useMemo(() => {
    return listings.filter((listing) => {
      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = listing.title.toLowerCase().includes(q);
        const matchesOperator = listing.operatorName.toLowerCase().includes(q);
        const matchesDesc = listing.description.toLowerCase().includes(q);
        const matchesLocation = listing.locationSpot.toLowerCase().includes(q);
        const matchesCategory = listing.category.toLowerCase().includes(q);
        if (!matchesTitle && !matchesOperator && !matchesDesc && !matchesLocation && !matchesCategory) {
          return false;
        }
      }

      // Category filter
      if (selectedCategory !== 'All' && listing.category !== selectedCategory) {
        return false;
      }

      // Open Today filter
      if (isOpenTodayOnly && !listing.isOpenToday) {
        return false;
      }

      // Pop-Up filter
      if (isPopUpOnly && !listing.isPopUp) {
        return false;
      }

      // Favorites only
      if (showFavoritesOnly && !favorites.includes(listing.id)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === 'alphabetical') {
        return a.title.localeCompare(b.title);
      }
      // 'featured'
      if (a.badgeTag && !b.badgeTag) return -1;
      if (!a.badgeTag && b.badgeTag) return 1;
      return 0;
    });
  }, [listings, searchQuery, selectedCategory, isOpenTodayOnly, isPopUpOnly, showFavoritesOnly, favorites, sortBy]);

  const pendingCount = useMemo(() => {
    return listings.filter((l) => l.triageStatus === 'pending_review').length;
  }, [listings]);

  const pendingListings = useMemo(() => {
    return listings.filter((l) => l.triageStatus === 'pending_review');
  }, [listings]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans antialiased selection:bg-teal-500 selection:text-white">
      
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl border border-teal-500/50 flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header & Hero */}
      <HeaderHero
        onOpenTideModal={() => setIsTideModalOpen(true)}
        onOpenSubmitModal={() => setIsSubmitModalOpen(true)}
        onOpenSovereignIsp={() => setIsSovereignIspOpen(true)}
        onOpenOwnerPortal={() => {
          const firstPlaceholder = listings.find((l) => l.isPlaceholder) || listings[0];
          handleOpenReplaceModal(firstPlaceholder);
        }}
        isOpenTodayFilter={isOpenTodayOnly}
        onToggleOpenToday={() => setIsOpenTodayOnly(!isOpenTodayOnly)}
        pendingCount={pendingCount}
        totalListings={listings.length}
      />

      {/* Community Notices Banner */}
      <CommunityNoticesBanner
        notices={communityNotices}
        onSelectListing={(notice) => setDetailListing(notice)}
      />

      {/* Sticky Search & Category Bar */}
      <SearchBarAndFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        isOpenTodayOnly={isOpenTodayOnly}
        onToggleOpenToday={() => setIsOpenTodayOnly(!isOpenTodayOnly)}
        isPopUpOnly={isPopUpOnly}
        onTogglePopUpOnly={() => setIsPopUpOnly(!isPopUpOnly)}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        totalResults={filteredListings.length}
      />

      {/* Main Content Feed Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Owner Onboarding & Info Replace Callout Banner */}
        {placeholderCount > 0 && (
          <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-slate-950 text-white p-4 sm:p-5 rounded-2xl border border-teal-500/40 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="p-3 bg-teal-500 text-slate-950 rounded-2xl shadow-lg shrink-0">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest bg-teal-900/80 text-teal-300 px-2 py-0.5 rounded border border-teal-700">
                    Business Owner Portal
                  </span>
                  <span className="text-xs text-amber-300 font-bold">
                    {placeholderCount} placeholder listing{placeholderCount > 1 ? 's' : ''} available to claim
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-bold font-serif text-white mt-1">
                  Are you a Port Waikato business owner, food truck, or artisan?
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  Upload your real shop photos, update live operating hours, provide your direct WhatsApp, and host a Sovereign ISP WiFi node.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                const target = listings.find((l) => l.isPlaceholder) || listings[0];
                handleOpenReplaceModal(target);
              }}
              className="px-4 py-2.5 bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md shrink-0 flex items-center justify-center gap-1.5 active:scale-95"
            >
              <span>Replace Info & Upload Photos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Saved Favorites Shortcut Bar if any favorites exist */}
        {favorites.length > 0 && (
          <div className="bg-white p-3.5 rounded-2xl border border-rose-200/80 shadow-xs flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-rose-100 text-rose-600 rounded-xl">
                <Heart className="w-4 h-4 fill-rose-600" />
              </span>
              <span className="text-xs font-bold text-slate-800">
                You have {favorites.length} saved spot{favorites.length > 1 ? 's' : ''} in your Port Waikato shortlist.
              </span>
            </div>
            <button
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                showFavoritesOnly
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
              }`}
            >
              {showFavoritesOnly ? 'Show All Listings' : 'Filter Saved Only'}
            </button>
          </div>
        )}

        {/* View Mode Switching: Map View vs Grid/List Board */}
        {viewMode === 'map' ? (
          <div id="map-section" className="space-y-6">
            <InteractiveMap
              listings={listings}
              onSelectListing={(listing) => setDetailListing(listing)}
            />
          </div>
        ) : (
          <section id="directory" className="space-y-6">
            
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
              <div>
                <h2 className="text-2xl font-bold font-serif text-slate-900 tracking-tight flex items-center gap-2">
                  <span>The Local Board & Directory</span>
                  {selectedCategory !== 'All' && (
                    <span className="text-xs font-sans font-extrabold uppercase bg-teal-100 text-teal-800 px-2.5 py-0.5 rounded-full">
                      {selectedCategory}
                    </span>
                  )}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Local coffee trucks, art trails, trade services, and community announcements in Port Waikato.
                </p>
              </div>

              {/* Quick Submit CTA inline */}
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  onClick={() => setIsSovereignIspOpen(true)}
                  className="text-xs font-bold text-teal-900 bg-teal-50 hover:bg-teal-100 px-3.5 py-2 rounded-xl border border-teal-200 transition-colors flex items-center gap-1.5"
                >
                  <Wifi className="w-3.5 h-3.5 text-teal-700" />
                  <span>Sovereign ISP</span>
                </button>

                <button
                  onClick={() => setIsSubmitModalOpen(true)}
                  className="text-xs font-bold text-slate-950 bg-teal-400 hover:bg-teal-300 px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>+ Submit Ad</span>
                </button>
              </div>
            </div>

            {/* Listings Grid or List */}
            {filteredListings.length > 0 ? (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                    : 'space-y-3'
                }
              >
                {filteredListings.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    onSelect={(l) => setDetailListing(l)}
                    onClaimOrReport={(l, type) => setClaimReportListing({ listing: l, action: type })}
                    onReplaceInfo={handleOpenReplaceModal}
                    isFavorite={favorites.includes(listing.id)}
                    onToggleFavorite={handleToggleFavorite}
                    viewMode={viewMode}
                  />
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="py-16 px-6 bg-white rounded-3xl border border-slate-200 text-center space-y-4 max-w-lg mx-auto shadow-xs">
                <div className="w-14 h-14 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mx-auto">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-serif">
                  No listings found for these filters
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Try adjusting your search keywords, clearing your filter criteria, or submit a new listing for this category!
                </p>
                <div className="pt-2 flex items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                      setIsOpenTodayOnly(false);
                      setIsPopUpOnly(false);
                      setShowFavoritesOnly(false);
                    }}
                    className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-900 transition-colors"
                  >
                    Reset All Filters
                  </button>
                  <button
                    onClick={() => setIsSubmitModalOpen(true)}
                    className="px-4 py-2 bg-teal-400 text-slate-950 rounded-xl text-xs font-bold hover:bg-teal-300 transition-colors"
                  >
                    + Submit New Listing
                  </button>
                </div>
              </div>
            )}

          </section>
        )}

      </main>

      {/* Community Moderator Triage Queue Admin Panel */}
      <TriageAdminPanel
        pendingListings={pendingListings}
        onApprove={handleApproveListing}
        onReject={handleRejectListing}
        onResetSeedData={handleResetSeedData}
      />

      {/* Footer */}
      <Footer
        onOpenSubmitModal={() => setIsSubmitModalOpen(true)}
        onOpenTideModal={() => setIsTideModalOpen(true)}
      />

      {/* Modals */}
      <TideSurfModal
        isOpen={isTideModalOpen}
        onClose={() => setIsTideModalOpen(false)}
      />

      <AdSubmissionModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        onSubmit={handleAddNewListing}
      />

      <ListingDetailModal
        listing={detailListing}
        isOpen={!!detailListing}
        onClose={() => setDetailListing(null)}
        onClaimOrReport={(l, type) => setClaimReportListing({ listing: l, action: type })}
        onReplaceInfo={handleOpenReplaceModal}
        isFavorite={detailListing ? favorites.includes(detailListing.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onJumpToMap={handleJumpToMap}
      />

      <ClaimReportModal
        listing={claimReportListing?.listing || null}
        isOpen={!!claimReportListing}
        onClose={() => setClaimReportListing(null)}
        initialAction={claimReportListing?.action || 'claim'}
        onSubmitClaimReport={handleSubmitClaimReport}
      />

      {/* Sovereign ISP Mesh Portal */}
      <SovereignIspPortal
        isOpen={isSovereignIspOpen}
        onClose={() => setIsSovereignIspOpen(false)}
        onHostNewNode={(newNode) => {
          showToast(`Sovereign ISP node "${newNode.name}" added to live mesh!`);
        }}
      />

      {/* Owner Info Replacer Modal */}
      <OwnerInfoReplacerModal
        listing={replaceTargetListing}
        isOpen={isReplaceModalOpen}
        onClose={() => {
          setIsReplaceModalOpen(false);
          setReplaceTargetListing(null);
        }}
        onSaveReplace={handleSaveReplaceListing}
      />

    </div>
  );
}
