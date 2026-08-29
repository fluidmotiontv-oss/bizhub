import React from 'react';
import { Search, X, SlidersHorizontal, LayoutGrid, List, Map, Coffee, Palette, Wrench, Megaphone, CheckCircle2 } from 'lucide-react';
import { Category } from '../types';

interface SearchBarAndFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
  isOpenTodayOnly: boolean;
  onToggleOpenToday: () => void;
  isPopUpOnly: boolean;
  onTogglePopUpOnly: () => void;
  viewMode: 'grid' | 'list' | 'map';
  onViewModeChange: (mode: 'grid' | 'list' | 'map') => void;
  sortBy: 'featured' | 'newest' | 'alphabetical';
  onSortByChange: (sort: 'featured' | 'newest' | 'alphabetical') => void;
  totalResults: number;
}

const CATEGORY_ITEMS: { label: Category; icon: React.ReactNode; color: string }[] = [
  { label: 'All', icon: <SlidersHorizontal className="w-4 h-4" />, color: 'bg-slate-800 text-white' },
  { label: 'Pop-Ups & Coffee', icon: <Coffee className="w-4 h-4" />, color: 'bg-teal-600 text-white' },
  { label: 'Art & Galleries', icon: <Palette className="w-4 h-4" />, color: 'bg-amber-600 text-white' },
  { label: 'Services & Trades', icon: <Wrench className="w-4 h-4" />, color: 'bg-slate-700 text-white' },
  { label: 'Community Notice', icon: <Megaphone className="w-4 h-4" />, color: 'bg-rose-600 text-white' }
];

export const SearchBarAndFilters: React.FC<SearchBarAndFiltersProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  isOpenTodayOnly,
  onToggleOpenToday,
  isPopUpOnly,
  onTogglePopUpOnly,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortByChange,
  totalResults,
}) => {
  return (
    <div className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
        
        {/* Top Controls: Search Bar + View Mode + Sort */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          
          {/* Live Search Input */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by business name, coffee cart, artist, trade, or location (e.g. Sunset Beach)..."
              className="w-full pl-11 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* View Toggle + Sort Dropdown */}
          <div className="flex items-center gap-2 justify-between md:justify-end">
            
            {/* Sort Selector */}
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value as any)}
              className="bg-slate-50 border border-slate-300 text-slate-700 text-xs font-semibold py-2.5 px-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
            >
              <option value="featured">Sort: Featured Spots</option>
              <option value="newest">Sort: Newly Submitted</option>
              <option value="alphabetical">Sort: Name (A-Z)</option>
            </select>

            {/* View Mode Buttons */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => onViewModeChange('grid')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
                <span className="hidden sm:inline">Grid</span>
              </button>

              <button
                onClick={() => onViewModeChange('list')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'list'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Compact List View"
              >
                <List className="w-4 h-4" />
                <span className="hidden sm:inline">List</span>
              </button>

              <button
                onClick={() => onViewModeChange('map')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'map'
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Interactive Map View"
              >
                <Map className="w-4 h-4" />
                <span>Map</span>
              </button>
            </div>

          </div>
        </div>

        {/* Category Tag Chips + Filter Toggles */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          
          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
            {CATEGORY_ITEMS.map((cat) => {
              const isSelected = selectedCategory === cat.label;
              return (
                <button
                  key={cat.label}
                  onClick={() => onCategoryChange(cat.label)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-semibold whitespace-nowrap transition-all duration-150 border ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm scale-102'
                      : 'bg-slate-100/80 hover:bg-slate-200/80 text-slate-700 border-slate-200'
                  }`}
                >
                  <span className={isSelected ? 'text-teal-300' : 'text-slate-500'}>
                    {cat.icon}
                  </span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Toggle Chips (Open Today, Pop-Up Only) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onToggleOpenToday}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                isOpenTodayOnly
                  ? 'bg-emerald-100 text-emerald-900 border-emerald-300 font-bold'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <CheckCircle2 className={`w-3.5 h-3.5 ${isOpenTodayOnly ? 'text-emerald-700' : 'text-slate-400'}`} />
              <span>Open Today</span>
            </button>

            <button
              onClick={onTogglePopUpOnly}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                isPopUpOnly
                  ? 'bg-teal-100 text-teal-900 border-teal-300 font-bold'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Coffee className={`w-3.5 h-3.5 ${isPopUpOnly ? 'text-teal-700' : 'text-slate-400'}`} />
              <span>Pop-Ups Only</span>
            </button>

            <span className="text-xs text-slate-500 font-medium pl-2 border-l border-slate-200">
              <strong>{totalResults}</strong> result{totalResults !== 1 ? 's' : ''}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};
