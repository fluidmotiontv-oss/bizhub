import { SovereignMeshNode, MeshPacketMessage, IntranetDocument } from '../types';

export const INITIAL_SOVEREIGN_MESH_NODES: SovereignMeshNode[] = [
  {
    id: 'node-sunset-01',
    name: 'Sunset Beach Tower Gateway (Node-01)',
    type: 'Starlink Gateway Node',
    location: 'Sunset Beach Lifeguard Pavilion Roof, Marine Parade',
    coordinates: { x: 22, y: 38 },
    status: 'online',
    powerSource: 'Solar + LiFePO4 Battery',
    batteryPercent: 96,
    solarWatts: 340,
    frequency: '5.8 GHz Backhaul + 2.4 GHz Guest Hotspot',
    signalStrengthDbm: -48,
    connectedClients: 42,
    bandwidthUsedGb: 184.2,
    hostOperator: 'Sunset Beach SLS & Community Mesh Guild',
    emergencyRadioChannel: 'Ch 1 - Port Waikato SLS Emergency (477.025 MHz)',
    publicSsid: 'SovereignISP_SunsetBeach_Free',
    uptimeHours: 720,
    isCommunityStarlinkRelay: true
  },
  {
    id: 'node-woolshed-02',
    name: 'Brasell Woolshed Cultural Relay (Node-02)',
    type: '5.8GHz AirMax Backhaul',
    location: 'Brasell Woolshed, Centreway Road',
    coordinates: { x: 58, y: 46 },
    status: 'online',
    powerSource: 'Mains + Smart UPS',
    batteryPercent: 100,
    solarWatts: 0,
    frequency: '5.8 GHz Ubiquiti Point-to-Point',
    signalStrengthDbm: -52,
    connectedClients: 19,
    bandwidthUsedGb: 92.6,
    hostOperator: 'Art at the Port Collective',
    emergencyRadioChannel: 'Ch 3 - Artisan & Pop-up Traders (477.100 MHz)',
    publicSsid: 'SovereignISP_Woolshed_Community',
    uptimeHours: 540,
    isCommunityStarlinkRelay: false
  },
  {
    id: 'node-wharf-03',
    name: 'Waikato River Wharf Marine Node (Node-03)',
    type: 'Solar LoRa 915MHz Relay',
    location: 'Wharf Reserve Jetty Mast',
    coordinates: { x: 74, y: 28 },
    status: 'mesh_relaying',
    powerSource: 'Solar + LiFePO4 Battery',
    batteryPercent: 88,
    solarWatts: 180,
    frequency: '915 MHz LoRa Meshtastic + 2.4GHz WiFi',
    signalStrengthDbm: -61,
    connectedClients: 14,
    bandwidthUsedGb: 45.1,
    hostOperator: 'Lower Waikato Whitebaiters Assoc.',
    emergencyRadioChannel: 'Ch 2 - Marine & River Swell (VHF Ch 16 / 67)',
    publicSsid: 'SovereignISP_Wharf_Relay',
    uptimeHours: 1240,
    isCommunityStarlinkRelay: false
  },
  {
    id: 'node-dunes-04',
    name: 'Cobourne Dune Solar Repeater (Node-04)',
    type: 'Solar LoRa 915MHz Relay',
    location: 'High Dune Hilltop Lookout Mast',
    coordinates: { x: 35, y: 22 },
    status: 'online',
    powerSource: 'Solar + LiFePO4 Battery',
    batteryPercent: 91,
    solarWatts: 220,
    frequency: '915 MHz Long-Range Meshtastic Mesh',
    signalStrengthDbm: -55,
    connectedClients: 8,
    bandwidthUsedGb: 12.8,
    hostOperator: 'Port Waikato Environmental Trust',
    emergencyRadioChannel: 'Ch 4 - Civil Defense / Dune Watch',
    publicSsid: 'SovereignISP_Dunes_SolarRelay',
    uptimeHours: 2100,
    isCommunityStarlinkRelay: false
  },
  {
    id: 'node-town-05',
    name: 'Town Centre Civic Hub (Node-05)',
    type: 'Starlink Gateway Node',
    location: 'Centreway Road General Store & Hall',
    coordinates: { x: 62, y: 50 },
    status: 'online',
    powerSource: 'Mains + Smart UPS',
    batteryPercent: 100,
    solarWatts: 0,
    frequency: 'Dual Band 2.4/5GHz + LoRa Base',
    signalStrengthDbm: -44,
    connectedClients: 36,
    bandwidthUsedGb: 231.5,
    hostOperator: 'The Bay Store & Town Volunteers',
    emergencyRadioChannel: 'Ch 1 - Port Emergency & Council Dispatch',
    publicSsid: 'SovereignISP_TownCentre_Free',
    uptimeHours: 890,
    isCommunityStarlinkRelay: true
  },
  {
    id: 'node-maunsell-06',
    name: 'Maunsell Bach Citizen Node (Node-06)',
    type: 'Bach Citizen Mesh Repeater',
    location: '14 Maunsell Road (Black Bach Studio)',
    coordinates: { x: 42, y: 30 },
    status: 'online',
    powerSource: 'Solar + LiFePO4 Battery',
    batteryPercent: 94,
    solarWatts: 150,
    frequency: '2.4 GHz Outdoor Mesh + LoRa Packet',
    signalStrengthDbm: -59,
    connectedClients: 11,
    bandwidthUsedGb: 38.4,
    hostOperator: 'Moana Vance (Citizen Host)',
    emergencyRadioChannel: 'Ch 3 - Artisan & Pop-up Traders',
    publicSsid: 'SovereignISP_Maunsell_Host',
    uptimeHours: 320,
    isCommunityStarlinkRelay: false
  }
];

export const INITIAL_MESH_PACKETS: MeshPacketMessage[] = [
  {
    id: 'pkt-001',
    channel: 'emergency',
    senderCallsign: 'PW-SLS-TOWER',
    nodeOrigin: 'Sunset Beach Pavilion (Node-01)',
    timestamp: '10 mins ago',
    text: '🚩 BEACH SAFETY: High tide peak incoming at 11:42 AM. Strong offshore rip active near South Rock. Patrol flags positioned 50m north of surf tower.',
    hops: 1,
    signalRssi: -54
  },
  {
    id: 'pkt-002',
    channel: 'traders',
    senderCallsign: 'SUNSET-COFFEE-MOBILE',
    nodeOrigin: 'Sunset Beach Carpark (Node-01)',
    timestamp: '25 mins ago',
    text: '☕ Sunset Espresso open! Fresh Supreme flat whites, almond croissants, and ice creams ready. Accepting cash & local Sovereign mesh tap payment.',
    hops: 2,
    signalRssi: -62
  },
  {
    id: 'pkt-003',
    channel: 'community',
    senderCallsign: 'DUNE-CARE-LEAD',
    nodeOrigin: 'Dune Solar Repeater (Node-04)',
    timestamp: '42 mins ago',
    text: '🌱 Working Bee this Saturday 9 AM at Cobourne Reserve. 200 native Pingao seedlings arrived for dune stabilization. Morning tea supplied!',
    hops: 3,
    signalRssi: -71
  },
  {
    id: 'pkt-004',
    channel: 'marine_surf',
    senderCallsign: 'RIVER-WHARF-WATCH',
    nodeOrigin: 'Wharf Marine Node (Node-03)',
    timestamp: '1 hour ago',
    text: '🎣 River conditions: Calm 0.4m ripple at river mouth. Whitebaiters reporting good clear run along northern bank. Boat ramp clear.',
    hops: 2,
    signalRssi: -58
  }
];

export const INTRANET_DOCUMENTS: IntranetDocument[] = [
  {
    id: 'doc-01',
    title: 'Port Waikato Emergency Civil Defense & Tsunami Evacuation Routes',
    category: 'Emergency & Civil Defense',
    summary: 'Higher ground assembly points at Marae Ridge, Cobourne lookout, and Tuakau inland evacuation corridors.',
    lastSynced: 'Today at 06:00 AM (Edge Cached)',
    sizeKb: 340,
    fileType: 'PDF / Offline Guide'
  },
  {
    id: 'doc-02',
    title: 'Port Waikato Off-Grid Power, Water Tank & Tanker Deliveries',
    category: 'Water & Power Outages',
    summary: 'Local water truck operators, generator fuel reserves at The Bay Store, and communal bore refill stations.',
    lastSynced: 'Today at 08:30 AM (Edge Cached)',
    sizeKb: 185,
    fileType: 'Directory & Map'
  },
  {
    id: 'doc-03',
    title: 'Port Waikato Tide, Swell & Bar Crossing Hydrographic Chart 2026',
    category: 'Tides & Swell Forecast',
    summary: 'Complete lunar tide graphs, bar hazard warnings, sandbar shifting telemetry, and boat ramp navigation.',
    lastSynced: 'Live Synced via Starlink Uplink',
    sizeKb: 512,
    fileType: 'Chart & Geo Data'
  },
  {
    id: 'doc-04',
    title: 'Port Waikato Full Business, Artisan & Pop-up Directory (Offline Bundle)',
    category: 'Offline Community Directory',
    summary: 'Complete downloadable offline snapshot of all coffee trucks, art galleries, tradesmen, and notice boards.',
    lastSynced: 'Continuous Local Storage Cache',
    sizeKb: 720,
    fileType: 'Offline App Bundle'
  }
];
