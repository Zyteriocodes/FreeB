#!/usr/bin/env node
/**
 * Merges verified upcoming events into events.json (run manually).
 * Does not scrape Hoos Involved (SPA) or Instagram (login). See scripts/README-events.md.
 */
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const path = join(root, 'events.json');
const V = '2026-11-30';
const data = JSON.parse(readFileSync(path, 'utf8'));

const places = {
  rotunda: { name: 'The Rotunda & Lawn', address: 'The Lawn, University of Virginia, Charlottesville, VA', lat: 38.0355, lng: -78.5034, geoSource: 'OSM' },
  downtown_mall: { name: 'Charlottesville Downtown Mall', address: 'Downtown Mall, Charlottesville, VA 22902', lat: 38.02986, lng: -78.47937, geoSource: 'OSM' },
  city_hall_plaza: { name: 'City Hall Plaza (tree lighting)', address: '605 E Main St, Charlottesville, VA 22902', lat: 38.0293, lng: -78.4767, geoSource: 'OSM' },
  city_market: { name: 'Charlottesville City Market', address: '100 W Water St, Charlottesville, VA 22902', lat: 38.029, lng: -78.4785, geoSource: 'OSM' },
  ubc: { name: 'University Baptist Church', address: '1223 W Main St, Charlottesville, VA 22903', lat: 38.03437, lng: -78.4869, geoSource: 'OSM' },
  carrs_hill: { name: "Carr's Hill", address: "Carr's Hill, University of Virginia, Charlottesville, VA", lat: 38.0369, lng: -78.5042, geoSource: 'OSM' },
  newcomb_theater: { name: 'Newcomb Hall Theater', address: 'Newcomb Hall Theater, University of Virginia, Charlottesville, VA', lat: 38.0358, lng: -78.50665, geoSource: 'OSM' },
  fralin: { name: 'The Fralin Museum of Art', address: '155 Rugby Rd, Charlottesville, VA 22904', lat: 38.03811, lng: -78.50478, geoSource: 'OSM' },
  helms: { name: 'Helms Theatre', address: 'Helms Theatre, University of Virginia, Charlottesville, VA', lat: 38.0329, lng: -78.5037, geoSource: 'OSM' },
  paramount: { name: 'The Paramount Theater', address: '215 E Main St, Charlottesville, VA 22902', lat: 38.0302, lng: -78.479, geoSource: 'OSM' },
  rotunda_dome: { name: 'Rotunda Dome Room', address: 'Rotunda Dome Room, University of Virginia, Charlottesville, VA', lat: 38.0355, lng: -78.5034, geoSource: 'OSM' },
  slaughter: { name: 'Slaughter Recreation Center', address: 'Slaughter Recreation Center, Charlottesville, VA', lat: 38.0305, lng: -78.517, geoSource: 'OSM' },
  ting: { name: 'Ting Pavilion', address: '700 E Main St, Charlottesville, VA 22902', lat: 38.0296, lng: -78.4775, geoSource: 'OSM' },
  wtju: { name: 'The Stage at WTJU', address: '2244 Ivy Rd, Charlottesville, VA 22903', lat: 38.044, lng: -78.508, geoSource: 'OSM' },
  city_clay: { name: 'City Clay', address: '313 Second St SE, Charlottesville, VA 22902', lat: 38.0298, lng: -78.4812, geoSource: 'OSM' }
};
Object.assign(data.places, places);

const ev = (o) => ({
  submitted: false,
  paidAdmission: false,
  freeAdmission: true,
  freeItems: false,
  featured: false,
  featurePriority: 0,
  offGrounds: false,
  tags: [],
  image: null,
  verifiedOn: V,
  ...o
});

const newEvents = [
  ev({
    id: 'lighting-of-the-lawn-2026',
    title: 'Lighting of the Lawn',
    org: 'Lighting of the Lawn student committee',
    category: 'Festival',
    tags: ['winter', 'holiday', 'clubs', 'music'],
    placeId: 'rotunda',
    start: '2026-12-03T18:00:00-05:00',
    end: '2026-12-03T21:30:00-05:00',
    description:
      'Theme “In Harmony”: doors 6 p.m., performances 7 p.m., poem and Good Old Song at 8:40–8:50, Lawn and Rotunda lit at 9 p.m. Food trucks on the South Lawn.',
    freeAdmission: true,
    freeItems: false,
    costNote: 'Free admission',
    featured: true,
    featurePriority: 1000,
    imageLocal: 'events/lighting-of-the-lawn.jpg',
    sourceUrl: 'https://www.lightingofthelawn.com/',
    sourceName: 'lightingofthelawn.com'
  }),
  ev({
    id: 'grand-illumination-2026',
    title: 'Charlottesville Grand Illumination',
    org: 'City of Charlottesville Parks & Recreation',
    category: 'Festival',
    tags: ['winter', 'holiday', 'off-grounds'],
    placeId: 'downtown_mall',
    start: '2026-12-05T09:00:00-05:00',
    end: '2026-12-05T18:00:00-05:00',
    description: 'Full-day Downtown Mall celebration; tree lighting at City Hall Plaza at 5:30 p.m. Free parking in Market & Water Street garages.',
    freeAdmission: true,
    offGrounds: true,
    costNote: 'Free',
    featurePriority: 50,
    sourceUrl: 'https://www.charlottesville.gov/Calendar.aspx?EID=3720',
    sourceName: 'charlottesville.gov'
  }),
  ev({
    id: 'holiday-market-city-market-dec5',
    title: 'Holiday Market at City Market',
    org: 'Charlottesville City Market',
    category: 'Social',
    tags: ['winter', 'holiday', 'off-grounds'],
    placeId: 'city_market',
    start: '2026-12-05T09:00:00-05:00',
    end: '2026-12-05T13:00:00-05:00',
    description: 'Morning holiday market on the Downtown Mall (Grand Illumination weekend).',
    freeAdmission: true,
    offGrounds: true,
    sourceUrl: 'https://cvillejournal.com/christmas-parade-and-tree-lighting/',
    sourceName: 'cvillejournal.com'
  }),
  ev({
    id: 'tree-lighting-city-hall-dec5',
    title: 'Grand Illumination Tree Lighting',
    org: 'City of Charlottesville',
    category: 'Festival',
    tags: ['winter', 'holiday', 'off-grounds'],
    placeId: 'city_hall_plaza',
    start: '2026-12-05T17:30:00-05:00',
    end: '2026-12-05T18:00:00-05:00',
    description: 'Annual tree lighting at City Hall Plaza.',
    freeAdmission: true,
    offGrounds: true,
    sourceUrl: 'https://www.charlottesville.gov/m/newsflash/Home/Detail/2756',
    sourceName: 'charlottesville.gov'
  }),
  ev({
    id: 'arts-on-the-hill-dec1',
    title: 'Arts on the Hill: Music of Hope and Healing',
    org: 'UVA Arts / UVA Health',
    category: 'Arts',
    tags: ['winter', 'music'],
    placeId: 'carrs_hill',
    start: '2026-12-01T17:00:00-05:00',
    end: '2026-12-01T18:30:00-05:00',
    description: 'Celebrating the healing power of music at UVA Health.',
    sourceUrl: 'https://arts.virginia.edu/calendar',
    sourceName: 'arts.virginia.edu'
  }),
  ev({
    id: 'group-voice-recital-dec1',
    title: 'Group Voice Class Recital',
    org: 'UVA Department of Music',
    category: 'Arts',
    tags: ['music', 'clubs'],
    placeId: 'newcomb_theater',
    start: '2026-12-01T19:00:00-05:00',
    end: '2026-12-01T21:00:00-05:00',
    description: 'Popular Music Group Voice Class recital.',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'voice-studio-nakasian-dec2',
    title: 'Voice Students — Studio of Stephanie Nakasian',
    org: 'UVA Department of Music',
    category: 'Arts',
    tags: ['music'],
    placeId: 'newcomb_theater',
    start: '2026-12-02T19:00:00-05:00',
    end: '2026-12-02T20:30:00-05:00',
    description: 'Student voice recital in Newcomb Theater.',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'housing-virtual-dec3',
    title: 'Upperclass Housing Virtual Office Hours',
    org: 'Housing & Residence Life',
    category: 'Social',
    tags: ['clubs'],
    placeId: 'newcomb',
    start: '2026-12-03T15:00:00-05:00',
    end: '2026-12-03T17:00:00-05:00',
    description: 'Virtual Q&A on upperclass housing selection.',
    sourceUrl: 'https://studentaffairs.virginia.edu/events',
    sourceName: 'studentaffairs.virginia.edu'
  }),
  ev({
    id: 'glee-christmas-dec4',
    title: 'Virginia Glee Club 86th Annual Christmas Concert',
    org: 'Virginia Glee Club',
    category: 'Arts',
    tags: ['winter', 'holiday', 'music', 'clubs'],
    placeId: 'old_cabell',
    start: '2026-12-04T20:00:00-05:00',
    end: '2026-12-04T21:30:00-05:00',
    description: 'Holiday concert in Old Cabell Hall.',
    sourceUrl: 'https://arts.virginia.edu/calendar',
    sourceName: 'arts.virginia.edu'
  }),
  ev({
    id: 'glee-ubc-dec5',
    title: 'Virginia Glee Club Christmas Concert (UBC)',
    org: 'Virginia Glee Club',
    category: 'Arts',
    tags: ['winter', 'holiday', 'music', 'clubs'],
    placeId: 'ubc',
    start: '2026-12-05T19:00:00-05:00',
    end: '2026-12-05T21:00:00-05:00',
    description: 'Second night of the Glee Club Christmas concerts at University Baptist Church.',
    sourceUrl: 'https://arts.virginia.edu/calendar',
    sourceName: 'arts.virginia.edu'
  }),
  ev({
    id: 'vwc-candlelight-dec4',
    title: "Virginia Women's Chorus Candlelight Concert",
    org: "Virginia Women's Chorus",
    category: 'Arts',
    tags: ['winter', 'holiday', 'music', 'clubs'],
    placeId: 'ubc',
    start: '2026-12-04T17:30:00-05:00',
    end: '2026-12-04T19:00:00-05:00',
    description: '43rd annual candlelight concerts.',
    paidAdmission: true,
    freeAdmission: false,
    costNote: 'Tickets approx. $15–$20 (student discounts available)',
    sourceUrl: 'https://www.virginiawomenschorus.org/events',
    sourceName: 'virginiawomenschorus.org'
  }),
  ev({
    id: 'vwc-candlelight-dec5',
    title: "Virginia Women's Chorus Candlelight Concert (matinee)",
    org: "Virginia Women's Chorus",
    category: 'Arts',
    tags: ['winter', 'holiday', 'music', 'clubs'],
    placeId: 'ubc',
    start: '2026-12-05T15:30:00-05:00',
    end: '2026-12-05T17:00:00-05:00',
    description: 'Second performance of the candlelight series.',
    paidAdmission: true,
    freeAdmission: false,
    costNote: 'Tickets approx. $15–$20',
    sourceUrl: 'https://www.virginiawomenschorus.org/events',
    sourceName: 'virginiawomenschorus.org'
  }),
  ev({
    id: 'family-holiday-dec5',
    title: 'Family Holiday Concerts (Wintersong tradition)',
    org: 'Charlottesville Symphony & UVA University Singers',
    category: 'Arts',
    tags: ['winter', 'holiday', 'music'],
    placeId: 'old_cabell',
    start: '2026-12-05T19:30:00-05:00',
    end: '2026-12-05T21:00:00-05:00',
    description: 'Annual family holiday concert; UVA student tickets available via Arts Box Office.',
    paidAdmission: true,
    freeAdmission: false,
    costNote: 'Ticketed; UVA student pricing available',
    sourceUrl: 'https://music.virginia.edu/family-holiday-concerts-2026',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'family-holiday-dec6',
    title: 'Family Holiday Concerts — Sunday matinee',
    org: 'Charlottesville Symphony & UVA University Singers',
    category: 'Arts',
    tags: ['winter', 'holiday', 'music'],
    placeId: 'old_cabell',
    start: '2026-12-06T15:30:00-05:00',
    end: '2026-12-06T17:00:00-05:00',
    description: 'Sunday matinee of the family holiday concerts.',
    paidAdmission: true,
    freeAdmission: false,
    costNote: 'Ticketed',
    sourceUrl: 'https://music.virginia.edu/family-holiday-concerts-2026',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'cello-recital-dec6',
    title: 'Cello Recital',
    org: 'UVA Department of Music',
    category: 'Arts',
    tags: ['music'],
    placeId: 'rotunda_dome',
    start: '2026-12-06T12:00:00-05:00',
    end: '2026-12-06T13:00:00-05:00',
    description: 'Student cello recital in the Rotunda Dome Room.',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'messiah-sing-in-dec9',
    title: '59th Annual Messiah Sing-In',
    org: 'UVA Department of Music',
    category: 'Arts',
    tags: ['winter', 'holiday', 'music'],
    placeId: 'old_cabell',
    start: '2026-12-09T20:00:00-05:00',
    end: '2026-12-09T21:30:00-05:00',
    description: 'Community sing-along of Handel’s Messiah.',
    paidAdmission: true,
    freeAdmission: false,
    costNote: 'Benefit concert — tickets via Arts Box Office',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'virginia-players-dec4',
    title: 'Virginia Players Lab: PLAY-TIME',
    org: 'Virginia Players',
    category: 'Arts',
    tags: ['clubs'],
    placeId: 'helms',
    start: '2026-12-04T19:00:00-05:00',
    end: '2026-12-04T20:00:00-05:00',
    description: '60-minute comedy in the Helms Theatre.',
    sourceUrl: 'https://arts.virginia.edu/calendar',
    sourceName: 'arts.virginia.edu'
  }),
  ev({
    id: 'cityclay-market-dec4',
    title: "City Clay Annual Holiday Gift Market",
    org: 'City Clay',
    category: 'Social',
    tags: ['winter', 'holiday', 'off-grounds'],
    placeId: 'city_clay',
    start: '2026-12-04T16:00:00-05:00',
    end: '2026-12-04T19:00:00-05:00',
    description: 'Handmade gifts and holiday treats.',
    offGrounds: true,
    sourceUrl: 'https://arts.virginia.edu/calendar',
    sourceName: 'arts.virginia.edu'
  }),
  ev({
    id: 'fralin-exhibit-dec',
    title: 'Collection and Translation: Thomas Jefferson in Southern France',
    org: 'The Fralin Museum of Art',
    category: 'Arts',
    placeId: 'fralin',
    start: '2026-12-01T10:00:00-05:00',
    end: '2026-12-31T17:00:00-05:00',
    description: 'Exhibition at The Fralin (check museum hours).',
    sourceUrl: 'https://www.visitcharlottesville.org/events/',
    sourceName: 'visitcharlottesville.org'
  }),
  ev({
    id: 'paramount-grinch-dec5',
    title: 'How the Grinch Stole Christmas — free film',
    org: 'The Paramount Theater',
    category: 'Arts',
    tags: ['winter', 'holiday', 'off-grounds'],
    placeId: 'paramount',
    start: '2026-12-05T19:00:00-05:00',
    end: '2026-12-05T21:00:00-05:00',
    description: 'Free screening during Grand Illumination; registration required.',
    freeAdmission: true,
    offGrounds: true,
    sourceUrl: 'https://cvillejournal.com/christmas-parade-and-tree-lighting/',
    sourceName: 'cvillejournal.com'
  }),
  ev({
    id: 'faculty-sender-feb6',
    title: 'Faculty Artist Series: Daniel Sender, violin',
    org: 'UVA Department of Music',
    category: 'Arts',
    tags: ['music'],
    placeId: 'old_cabell',
    start: '2027-02-06T19:30:00-05:00',
    end: '2027-02-06T21:00:00-05:00',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'symphony-beethoven-feb13',
    title: 'Charlottesville Symphony Masterworks: Love, Beethoven',
    org: 'Charlottesville Symphony at UVA',
    category: 'Arts',
    tags: ['music'],
    placeId: 'old_cabell',
    start: '2027-02-13T19:30:00-05:00',
    end: '2027-02-13T21:00:00-05:00',
    paidAdmission: true,
    freeAdmission: false,
    costNote: 'Ticketed',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'symphony-beethoven-feb14',
    title: 'Charlottesville Symphony Masterworks (Paramount)',
    org: 'Charlottesville Symphony',
    category: 'Arts',
    tags: ['music', 'off-grounds'],
    placeId: 'paramount',
    start: '2027-02-14T15:30:00-05:00',
    end: '2027-02-14T17:00:00-05:00',
    offGrounds: true,
    paidAdmission: true,
    freeAdmission: false,
    costNote: 'Ticketed',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'jazz-lawn-may5',
    title: 'Jazz on the Lawn',
    org: 'UVA Department of Music',
    category: 'Arts',
    tags: ['music', 'clubs'],
    placeId: 'lawn',
    start: '2027-05-05T12:00:00-04:00',
    end: '2027-05-05T13:30:00-04:00',
    description: 'Spring jazz on the Lawn (Homer Flat).',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'terra-voce-dec4',
    title: 'Terra Voce at Offbeat Roadhouse',
    org: 'Terra Voce / WTJU',
    category: 'Arts',
    tags: ['music', 'off-grounds'],
    placeId: 'wtju',
    start: '2026-12-04T20:00:00-05:00',
    end: '2026-12-04T21:00:00-05:00',
    offGrounds: true,
    sourceUrl: 'https://arts.virginia.edu/calendar',
    sourceName: 'arts.virginia.edu'
  }),
  ev({
    id: 'santa-fun-run-dec5',
    title: 'Santa Fun Run',
    org: 'The Arc of the Piedmont',
    category: 'Sports',
    tags: ['winter', 'holiday', 'off-grounds', 'sports'],
    placeId: 'city_hall_plaza',
    start: '2026-12-05T08:30:00-05:00',
    end: '2026-12-05T10:30:00-05:00',
    description: 'Morning fundraiser run at City Hall during Grand Illumination weekend.',
    offGrounds: true,
    sourceUrl: 'https://cvillejournal.com/christmas-parade-and-tree-lighting/',
    sourceName: 'cvillejournal.com'
  }),
  ev({
    id: 'crozet-brews-dec5',
    title: 'Crozet Winter Brews Festival',
    org: 'Crozet Artisan Depot',
    category: 'Social',
    tags: ['winter', 'off-grounds'],
    placeId: 'downtown_mall',
    start: '2026-12-05T12:00:00-05:00',
    end: '2026-12-05T18:00:00-05:00',
    description: 'Winter beer festival in Crozet (Visit Charlottesville listing).',
    paidAdmission: true,
    freeAdmission: false,
    offGrounds: true,
    costNote: 'Ticketed tasting',
    sourceUrl: 'https://www.visitcharlottesville.org/events/',
    sourceName: 'visitcharlottesville.org'
  }),
  ev({
    id: 'bartok-feb20',
    title: 'Faculty Artist Series: Bartok Sonata',
    org: 'UVA Department of Music',
    category: 'Arts',
    tags: ['music'],
    placeId: 'old_cabell',
    start: '2027-02-20T19:30:00-05:00',
    end: '2027-02-20T21:00:00-05:00',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'grad-composers-feb26',
    title: 'Graduate Composers Concert',
    org: 'UVA Department of Music',
    category: 'Arts',
    tags: ['music'],
    placeId: 'old_cabell',
    start: '2027-02-26T19:30:00-05:00',
    end: '2027-02-26T21:00:00-05:00',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'jazz-ensemble-apr2',
    title: 'UVA Jazz Ensemble Spring Concert',
    org: 'UVA Department of Music',
    category: 'Arts',
    tags: ['music', 'clubs'],
    placeId: 'old_cabell',
    start: '2027-04-02T19:30:00-04:00',
    end: '2027-04-02T21:00:00-04:00',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'digitalis-apr20',
    title: 'Digitalis 2027',
    org: 'UVA Department of Music',
    category: 'Arts',
    tags: ['music'],
    placeId: 'old_cabell',
    start: '2027-04-20T19:30:00-04:00',
    end: '2027-04-20T21:00:00-04:00',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'night-percussion-apr24',
    title: 'A Night of Percussion',
    org: 'UVA Department of Music',
    category: 'Arts',
    tags: ['music'],
    placeId: 'old_cabell',
    start: '2027-04-24T20:00:00-04:00',
    end: '2027-04-24T21:30:00-04:00',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'wind-ensemble-apr19',
    title: 'UVA Wind Ensemble Concert',
    org: 'UVA Department of Music',
    category: 'Arts',
    tags: ['music'],
    placeId: 'rice',
    start: '2027-04-19T19:30:00-04:00',
    end: '2027-04-19T21:00:00-04:00',
    description: 'Hunter Smith Band Building (listed on music.virginia.edu).',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  }),
  ev({
    id: 'concert-band-apr16',
    title: 'UVA Concert Band Concert',
    org: 'UVA Department of Music',
    category: 'Arts',
    tags: ['music'],
    placeId: 'amph',
    start: '2027-04-16T18:00:00-04:00',
    end: '2027-04-16T19:30:00-04:00',
    sourceUrl: 'https://music.virginia.edu/events-list',
    sourceName: 'music.virginia.edu'
  })
];

const removeIds = new Set(['upc-culturefest-tradition', 'upc-rotunda-sing']);
const existing = data.events.filter((e) => !removeIds.has(e.id));
const byId = new Map(existing.map((e) => [e.id, e]));
for (const e of newEvents) byId.set(e.id, e);

// Patch existing with verifiedOn + tags
for (const e of byId.values()) {
  if (!e.verifiedOn) e.verifiedOn = V;
  if (!e.tags) e.tags = [];
  if (e.freeItems) e.tags = [...new Set([...e.tags, 'giveaway'])];
  if (e.category === 'Food' && e.freeItems) e.tags = [...new Set([...e.tags, 'free-food'])];
  if (e.start && e.start.startsWith('2026-12')) e.tags = [...new Set([...e.tags, 'winter', 'holiday'])];
  if (e.id !== 'lighting-of-the-lawn-2026') {
    e.featured = false;
    if ((e.featurePriority || 0) >= 1000) e.featurePriority = 0;
  }
}

data.events = [...byId.values()].sort((a, b) => {
  const ta = a.start ? new Date(a.start).getTime() : 9e15;
  const tb = b.start ? new Date(b.start).getTime() : 9e15;
  return ta - tb;
});

data.lastUpdated = V;
data.notes =
  'Verified Dec 2026–spring listings from public organizers. Refresh with: node scripts/expand-events.mjs. Hoos Involved / Instagram not auto-scraped.';

writeFileSync(path, JSON.stringify(data, null, 2) + '\n');
console.log('events:', data.events.length, 'places:', Object.keys(data.places).length);