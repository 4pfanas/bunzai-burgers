// Site-wide constants for the Bunzai Burgers concept site.

export type Lang = 'en' | 'ar';

export const site = {
  /** Concept/proposal mode: adds noindex, a small "Concept preview" tag and a footer note. Set false once approved. */
  isConcept: true,
  brand: { en: 'Bunzai Burgers', ar: 'بنزاي برجر' },
  phone: '+971553733879',
  phoneDisplay: '+971 55 373 3879',
  orderUrl: 'https://www.talabat.com/uae/bunzai-burgers',
  instagram: 'https://www.instagram.com/bunzaiburgers/',
  instagramHandle: '@bunzaiburgers',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Bunzai%20Burgers%20Muwaileh&query_place_id=ChIJJQTzy3NfXz4RnXkTiWZ25Z8',
  address: { locality: 'Sharjah', street: 'University City Road, Muwaileh Commercial', country: 'AE' },
  geo: { lat: 25.3094375, lng: 55.4601255 },
  openingHours: ['Mo-Th 12:00-02:30', 'Sa-Su 12:00-02:30', 'Fr 13:30-02:30'],
  rating: { value: 4.8, count: 750 },
  themeColor: '#13205B',
} as const;

export const pathFor = (lang: Lang) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${lang === 'ar' ? '/ar/' : '/'}`;
