// Regions used for aggregated geographic statistics. Coordinates are APPROXIMATE
// region centers, used only to place one bubble per region on a map. Never exact locations.
// `aliases` are matched (lowercase, substring) against the free-text optional_location.
export const REGIONS = [
  { name: 'Addis Ababa', lat: 9.03, lng: 38.74, aliases: ['addis', 'አዲስ'] },
  { name: 'Oromia', lat: 8.0, lng: 39.0, aliases: ['oromia', 'oromiya', 'adama', 'nazret', 'jimma', 'bishoftu'] },
  { name: 'Amhara', lat: 11.5, lng: 38.0, aliases: ['amhara', 'bahir dar', 'gondar', 'dessie', 'debre'] },
  { name: 'Tigray', lat: 13.5, lng: 39.0, aliases: ['tigray', 'mekelle', 'mekele', 'adigrat'] },
  { name: 'Sidama', lat: 6.9, lng: 38.5, aliases: ['sidama', 'hawassa', 'awasa'] },
  { name: 'Somali', lat: 7.0, lng: 44.0, aliases: ['somali', 'jigjiga', 'jijiga'] },
  { name: 'Afar', lat: 11.7, lng: 41.0, aliases: ['afar', 'semera'] },
  { name: 'Dire Dawa', lat: 9.59, lng: 41.87, aliases: ['dire dawa', 'diredawa'] },
  { name: 'Harari', lat: 9.31, lng: 42.12, aliases: ['harari', 'harar'] },
  { name: 'Benishangul-Gumuz', lat: 10.5, lng: 35.0, aliases: ['benishangul', 'asosa', 'assosa'] },
  { name: 'Gambela', lat: 8.25, lng: 34.59, aliases: ['gambela', 'gambella'] },
  { name: 'Central Ethiopia', lat: 7.5, lng: 37.8, aliases: ['central ethiopia', 'hosaena', 'hossana', 'wolkite'] },
  { name: 'South Ethiopia', lat: 5.9, lng: 37.0, aliases: ['south ethiopia', 'arba minch', 'jinka'] },
  { name: 'South West Ethiopia', lat: 7.3, lng: 36.2, aliases: ['south west', 'southwest', 'bonga', 'mizan'] },
];

export function matchRegion(text) {
  const t = String(text || '').toLowerCase().trim();
  if (!t) return null;
  return REGIONS.find((r) => r.aliases.some((a) => t.includes(a))) || null;
}
