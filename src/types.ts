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
  galleryImages?: string[];
  badgeTag?: string; // e.g. "Local Favorite", "Seasonal Pop-Up", "Art Trail 2026", "Emergency Service"
  triageStatus: TriageStatus;
  verifiedOwner: boolean;
  isPlaceholder?: boolean; // true if this listing contains placeholder/seed info waiting for owner replace
  lastUpdatedByOwner?: string;
  sovereignIspNodeHosted?: boolean; // true if this spot hosts a Sovereign ISP mesh node
  sovereignIspSsid?: string;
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
  galleryImages?: string[];
  isPopUp: boolean;
  isOpenToday?: boolean;
  sovereignIspNodeHosted?: boolean;
}

export interface OwnerReplaceFormData {
  listingId: string;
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
  galleryImages: string[];
  isPopUp: boolean;
  isOpenToday: boolean;
  badgeTag: string;
  sovereignIspNodeHosted: boolean;
  sovereignIspSsid: string;
}

export interface PortWaikatoSpot {
  id: string;
  name: string;
  description: string;
  category: string;
  xPercentage: number; // For responsive map placement
  yPercentage: number;
}

export type MeshNodeType = 
  | 'Starlink Gateway Node'
  | 'Solar LoRa 915MHz Relay'
  | '5.8GHz AirMax Backhaul'
  | 'Public WiFi Hotspot Node'
  | 'Bach Citizen Mesh Repeater';

export type MeshNodeStatus = 'online' | 'mesh_relaying' | 'low_battery' | 'offline';

export interface SovereignMeshNode {
  id: string;
  name: string;
  type: MeshNodeType;
  location: string;
  coordinates: { x: number; y: number };
  status: MeshNodeStatus;
  powerSource: 'Solar + LiFePO4 Battery' | 'Mains + Smart UPS' | 'Generator Off-Grid';
  batteryPercent: number;
  solarWatts: number;
  frequency: string;
  signalStrengthDbm: number;
  connectedClients: number;
  bandwidthUsedGb: number;
  hostOperator: string;
  emergencyRadioChannel: string;
  publicSsid: string;
  uptimeHours: number;
  isCommunityStarlinkRelay: boolean;
}

export interface MeshPacketMessage {
  id: string;
  channel: 'emergency' | 'marine_surf' | 'traders' | 'community';
  senderCallsign: string;
  nodeOrigin: string;
  timestamp: string;
  text: string;
  isVoice?: boolean;
  audioDurationSeconds?: number;
  hops: number;
  signalRssi: number;
}

export interface IntranetDocument {
  id: string;
  title: string;
  category: 'Emergency & Civil Defense' | 'Tides & Swell Forecast' | 'Water & Power Outages' | 'Offline Community Directory';
  summary: string;
  lastSynced: string;
  sizeKb: number;
  fileType: string;
}
