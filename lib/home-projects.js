// "Các dự án đang được phân phối" — homepage carousel. Every project is a Masterise Homes project distributed by OneHousing.
export const HP_TITLE = 'Các dự án đang được phân phối';

// `st` in the catalog is 'hn' (north) or 'hcm' (south); there is no central-Vietnam project yet.
export const HP_REGIONS = [
  { key: 'all', label: 'Tất cả' },
  { key: 'bac', label: 'Miền Bắc' },
  { key: 'trung', label: 'Miền Trung' },
  { key: 'nam', label: 'Miền Nam' }
];
export const HP_REGION_OF = { hn: 'bac', hcm: 'nam' };
export const HP_EMPTY = 'Các dự án tại khu vực này sắp được cập nhật.';

// Segment tag shown on every card (colours match the segment rows above).
export const HP_TIERS = {
  masteri: { label: 'Masteri Collection', color: '#ECA130' },
  lumiere: { label: 'LUMIÈRE Series', color: '#2E381F' },
  branded: { label: 'Branded Residences', color: '#253C48' }
};

// Project list. `ts` (yyyymmdd of the latest update) drives the newest-first order; `img` is the card cover.
// Covers (public/img/p/<id>.webp, 680x816) are exterior / overall renders with no text, logo or plan baked in, pre-cropped to the card's 5:6 ratio.
export const HP_PROJECTS = [
  { id: 'crest', name: "LUMIÈRE Ocean Crest", st: 'hn', tier: 'lumiere', ts: 20260716, city: "Hà Nội", img: '/img/p/crest.webp' },
  { id: 'occ', name: "One Central Saigon", st: 'hcm', tier: 'branded', ts: 20260629, city: "TP. Hồ Chí Minh", img: '/img/p/occ.webp' },
  { id: 'bloom', name: "LUMIÈRE Hanoi Seasons Garden", st: 'hn', tier: 'lumiere', ts: 20260514, city: "Hà Nội", img: '/img/p/bloom.webp' },
  { id: 'coast', name: "Masteri Grand Coast", st: 'hn', tier: 'masteri', ts: 20260815, city: "Hưng Yên", img: '/img/p/coast.webp' },
  { id: 'grand-marina-saigon', name: "Grand Marina Saigon", st: 'hcm', tier: 'branded', ts: 20260803, city: "TP. Hồ Chí Minh", img: '/img/p/grand-marina-saigon.webp' },
  { id: 'lumiere-boulevard', name: "LUMIÈRE Boulevard", st: 'hcm', tier: 'lumiere', ts: 20260623, city: "TP. Hồ Chí Minh", img: '/img/p/lumiere-boulevard.webp' },
  { id: 'lumiere-essence-peak', name: "LUMIÈRE Essence Peak", st: 'hn', tier: 'lumiere', ts: 20260609, city: "Hà Nội", img: '/img/p/lumiere-essence-peak.webp' },
  { id: 'lumiere-evergreen', name: "LUMIÈRE Evergreen", st: 'hn', tier: 'lumiere', ts: 20260624, city: "Hà Nội", img: '/img/p/lumiere-evergreen.webp' },
  { id: 'lumiere-midtown', name: "LUMIÈRE Midtown", st: 'hcm', tier: 'lumiere', ts: 20260617, city: "TP. Hồ Chí Minh", img: '/img/p/lumiere-midtown.webp' },
  { id: 'lumiere-orient-pearl', name: "LUMIÈRE Orient Pearl", st: 'hn', tier: 'lumiere', ts: 20260609, city: "Hà Nội", img: '/img/p/lumiere-orient-pearl.webp' },
  { id: 'lumiere-prime-hills', name: "LUMIÈRE Prime Hills", st: 'hn', tier: 'lumiere', ts: 20260622, city: "Hà Nội", img: '/img/p/lumiere-prime-hills.webp' },
  { id: 'lumiere-springbay', name: "LUMIÈRE SpringBay", st: 'hn', tier: 'lumiere', ts: 20260622, city: "Hưng Yên", img: '/img/p/lumiere-springbay.webp' },
  { id: 'masteri-centre-point', name: "Masteri Centre Point", st: 'hcm', tier: 'masteri', ts: 20260623, city: "TP. Hồ Chí Minh", img: '/img/p/masteri-centre-point.webp' },
  { id: 'masteri-cosmo-central', name: "Masteri Cosmo Central", st: 'hcm', tier: 'masteri', ts: 20260602, city: "TP. Hồ Chí Minh", img: '/img/p/masteri-cosmo-central.webp' },
  { id: 'masteri-era-landmark', name: "Masteri Era Landmark", st: 'hn', tier: 'masteri', ts: 20260609, city: "Hưng Yên", img: '/img/p/masteri-era-landmark.webp' },
  { id: 'masteri-grand-avenue', name: "Masteri Grand Avenue", st: 'hn', tier: 'masteri', ts: 20260610, city: "Hà Nội", img: '/img/p/masteri-grand-avenue.webp' },
  { id: 'masteri-grand-view', name: "Masteri Grand View", st: 'hcm', tier: 'masteri', ts: 20260617, city: "TP. Hồ Chí Minh", img: '/img/p/masteri-grand-view.webp' },
  { id: 'masteri-lakeside', name: "Masteri LakeSide", st: 'hn', tier: 'masteri', ts: 20260609, city: "Hà Nội", img: '/img/p/masteri-lakeside.webp' },
  { id: 'masteri-park-place', name: "Masteri Park Place", st: 'hcm', tier: 'masteri', ts: 20260617, city: "TP. Hồ Chí Minh", img: '/img/p/masteri-park-place.webp' },
  { id: 'masteri-sky-quarter', name: "Masteri Sky Quarter", st: 'hn', tier: 'masteri', ts: 20260609, city: "Hà Nội", img: '/img/p/masteri-sky-quarter.webp' },
  { id: 'masteri-trinity-square', name: "Masteri Trinity Square", st: 'hn', tier: 'masteri', ts: 20260615, city: "Hưng Yên", img: '/img/p/masteri-trinity-square.webp' },
  { id: 'masteri-waterfront', name: "Masteri Waterfront", st: 'hn', tier: 'masteri', ts: 20260623, city: "Hà Nội", img: '/img/p/masteri-waterfront.webp' },
  { id: 'masteri-west-heights', name: "Masteri West Heights", st: 'hn', tier: 'masteri', ts: 20260624, city: "Hà Nội", img: '/img/p/masteri-west-heights.webp' },
  { id: 'the-grand-hanoi', name: "The Grand Hanoi", st: 'hn', tier: 'branded', ts: 20260803, city: "Hà Nội", img: '/img/p/the-grand-hanoi.webp' },
  { id: 'the-rivus', name: "The Rivus", st: 'hcm', tier: 'branded', ts: 20260731, city: "TP. Hồ Chí Minh", img: '/img/p/the-rivus.webp' }
];
