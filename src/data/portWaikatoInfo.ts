import { PortWaikatoSpot } from '../types';

export interface WeatherTideSummary {
  tempC: number;
  condition: string;
  wind: string;
  surfSwell: string;
  highTideTime: string;
  lowTideTime: string;
  waterTempC: number;
  patrolStatus: string;
  lastUpdated: string;
}

export const CURRENT_PORT_WAIKATO_WEATHER: WeatherTideSummary = {
  tempC: 19,
  condition: 'Partly Sunny & Coastal Breeze',
  wind: '12 knots SW (Clean Offshore)',
  surfSwell: '1.8m West Swell @ 11s (Sunset Beach Barrels)',
  highTideTime: '11:42 AM (3.2m)',
  lowTideTime: '5:55 PM (0.6m)',
  waterTempC: 16.5,
  patrolStatus: 'SLSNZ On Duty (Flags Up 10AM - 5PM)',
  lastUpdated: 'Live Feed (Port Waikato Weather Stn)'
};

export const PORT_WAIKATO_SPOTS: PortWaikatoSpot[] = [
  {
    id: 'spot-sunset-beach',
    name: 'Sunset Beach Pavilion & Carpark',
    description: 'Main surf beach area with black sand dunes, lifesaver club, coffee cart spot, and public amenities.',
    category: 'Surf & Pop-Up Hub',
    xPercentage: 22,
    yPercentage: 40
  },
  {
    id: 'spot-brasell-woolshed',
    name: 'Brasell Woolshed',
    description: 'Historic shearing shed converted into local art gallery, market venue, and community gathering hall.',
    category: 'Art & Heritage',
    xPercentage: 58,
    yPercentage: 46
  },
  {
    id: 'spot-wharf-reserve',
    name: 'Waikato River Wharf Reserve',
    description: 'Calm riverfront reserve, boat ramp, fishing spots, whitebait food trucks, and picnic benches.',
    category: 'River & Food',
    xPercentage: 74,
    yPercentage: 28
  },
  {
    id: 'spot-town-center',
    name: 'Centreway Rd Town Hub & General Store',
    description: 'General store, fuel station, postal box, community hall, and local trade office.',
    category: 'Essential Services',
    xPercentage: 62,
    yPercentage: 50
  },
  {
    id: 'spot-maunsell-rd',
    name: 'Maunsell Road Artisan Enclave',
    description: 'Local potteries, woodworkers, and home studios along the river dunes.',
    category: 'Artisans',
    xPercentage: 42,
    yPercentage: 30
  },
  {
    id: 'spot-cobourne-reserve',
    name: 'Cobourne Reserve & Sand Dunes',
    description: 'Native dune restoration zone, boardwalk trail, and bird watching estuary lookout.',
    category: 'Nature Reserve',
    xPercentage: 35,
    yPercentage: 22
  }
];

export const EMERGENCY_CONTACTS = [
  { name: 'Life Threatening Emergency', phone: '111', type: 'Emergency' },
  { name: 'Sunset Beach SLS Surf Patrol', phone: '09 232 9811', type: 'Surf Rescue' },
  { name: 'Port Waikato Volunteer Fire Brigade', phone: '09 232 9800', type: 'Fire & Rescue' },
  { name: 'Tuakau Health Center (Nearest Medical)', phone: '09 236 8088', type: 'Health Care' },
  { name: 'Waikato District Council (Roads & Water)', phone: '0800 492 452', type: 'Council' }
];
