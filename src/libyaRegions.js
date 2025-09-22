// src/libyaRegions.js
export const REGION_CENTER = {
  TRIPOLI:  { lat: 32.8872, lng: 13.1913, jitter: 0.25 },
  BENGHAZI: { lat: 32.1167, lng: 20.0667, jitter: 0.25 },
  MISRATA:  { lat: 32.3754, lng: 15.0925, jitter: 0.20 },
  SEBHA:    { lat: 27.0377, lng: 14.4283, jitter: 0.30 },
  AL_BAYDA: { lat: 32.7627, lng: 21.7551, jitter: 0.20 }
};

export const LIBYA_BOUNDS = {
  minLat: 19.0, minLng: 9.2,
  maxLat: 33.4, maxLng: 25.5
};

export function pointAround(cityKey) {
  const c = REGION_CENTER[cityKey];
  if (!c) return null;
  const rnd = n => (Math.random() - 0.5) * 2 * c.jitter;
  return { lat: c.lat + rnd(), lng: c.lng + rnd() };
}
