// The one place for business facts. Every page, the footer and the structured data read from here.
export const business = {
  name: 'AirBorne MotoLabs',
  url: 'https://airbornemotolabs.ca',
  phone: '(647) 909-2407',
  phoneIntl: '+16479092407',
  email: 'airbornemotolabs@gmail.com',
  instagram: 'https://www.instagram.com/airborne_motolabs/',
  googleProfile: 'https://www.google.com/maps?cid=14833830843170519242',
  // Matches the service areas on the Google Business Profile.
  areas: ['Toronto', 'Mississauga', 'Brampton', 'Vaughan', 'Oakville', 'Milton', 'Caledon', 'Halton Hills', 'Burlington', 'Etobicoke', 'North York'],
  feePerKm: '$1.50',
  // Set once the owner confirms real hours, e.g. ['Mo-Fr 09:00-19:00', 'Sa 10:00-16:00']. Must match Google.
  openingHours: null as string[] | null,
  // The quote form is received by the old site's form handler. See CLAUDE.md before changing.
  formAction: 'https://forms.airbornemotolabs.ca/quote-received/',
};

export const nav = [
  { href: '/dirt-bike-repair/', label: 'Dirt bikes' },
  { href: '/electric-dirt-bike-repair/', label: 'E-dirt bikes' },
  { href: '/atv-side-by-side-repair/', label: 'ATVs & side-by-sides' },
  { href: '/winter-storage-prep/', label: 'Winter prep' },
  { href: '/service-area/', label: 'Service area' },
  { href: '/faq/', label: 'FAQ' },
];
