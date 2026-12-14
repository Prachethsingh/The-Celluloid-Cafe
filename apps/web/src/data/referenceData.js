// Reference data for platform / country / genre pickers.
// NOTE: this module was imported by several components but missing from the
// repo (same data/ gitignore issue previously fixed for apps/api). Recreated
// with the shapes the components expect: PLATFORMS {id,name,color},
// COUNTRIES {code,name,flag}, GENRES string[].
export const PLATFORMS = [
  { id: 'netflix', name: 'Netflix', color: '#E50914' },
  { id: 'prime', name: 'Prime Video', color: '#00A8E1' },
  { id: 'hotstar', name: 'Disney+ Hotstar', color: '#1F80E0' },
  { id: 'disney', name: 'Disney+', color: '#113CCF' },
  { id: 'hbo', name: 'Max', color: '#5822B4' },
  { id: 'apple', name: 'Apple TV+', color: '#000000' },
  { id: 'hulu', name: 'Hulu', color: '#1CE783' },
  { id: 'paramount', name: 'Paramount+', color: '#0064FF' },
  { id: 'peacock', name: 'Peacock', color: '#000000' },
  { id: 'youtube', name: 'YouTube', color: '#FF0000' },
  { id: 'zee5', name: 'ZEE5', color: '#8230C6' },
  { id: 'sonyliv', name: 'SonyLIV', color: '#2B2B8F' },
  { id: 'jiocinema', name: 'JioCinema', color: '#D9008D' },
  { id: 'mubi', name: 'MUBI', color: '#001489' },
];

export const COUNTRIES = [
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷' },
  { code: 'AE', name: 'UAE', flag: '🇦🇪' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬' },
];

export const GENRES = [
  'All', 'Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Documentary',
  'Drama', 'Family', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sci-Fi',
  'Thriller', 'War', 'Western',
];
