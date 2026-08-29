export type Category = 
  | 'All'
  | 'Pop-Ups & Coffee'
  | 'Art & Galleries'
  | 'Services & Trades'
  | 'Community Notice';

export type TriageStatus = 'approved' | 'pending_review' | 'flagged';

export interface BusinessListing {
  id: string;
  title: string;
  operatorName: string;
  category: Category;
  description: string;
  locationSpot: string; // e.g. "Sunset Beach Carpark", "Brasell Woolshed", "Mobile Service"
  coordinates?: { x: number; y: number }; // percentage on custom map
  operatingDays: string; // e.g. "Thu - Sun: 7:00 AM - 2:00 PM"
  isPopUp: boolean;
  isOpenToday: boolean;
  phone?: string;
  email?: string;
  whatsapp?: string;
  website?: string;
  socials?: string;
  imageUrl: string;
  badgeTag?: string; // e.g. "Local Favorite", "Seasonal Pop-Up", "Art Trail 2026", "Emergency Service"
  triageStatus: TriageStatus;
  verifiedOwner: boolean;
  createdAt: string;
  reportsCount: number;
}

export interface ClaimReportFormData {
  listingId: string;
  type: 'claim' | 'report';
  fullName: string;
  email: string;
  phone: string;
  reasonOrDetails: string;
}

export interface NewListingFormData {
  title: string;
  operatorName: string;
  category: Category;
  description: string;
  locationSpot: string;
  operatingDays: string;
  phone: string;
  email: string;
  whatsapp: string;
  website: string;
  socials: string;
  imageUrl: string;
  isPopUp: boolean;
}

export interface PortWaikatoSpot {
  id: string;
  name: string;
  description: string;
  category: string;
  xPercentage: number; // For responsive map placement
  yPercentage: number;
}
