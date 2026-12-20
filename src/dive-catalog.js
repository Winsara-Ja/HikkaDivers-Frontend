export const packageGroups = [
  {
    id: 'intro',
    name: 'First-time dives',
    description: 'Try breathing underwater with an instructor, either in the pool or on an introductory dive.',
    image: 'descent.jpg',
    imageAlt: 'A scuba diver beneath rays of sunlight',
    offers: [
      { id: 'pool-test', name: 'Pool test dive', price: 45, preference: 'intro' },
      { id: 'discover-scuba', name: 'Discover Scuba Diving', price: 80, preference: 'intro' },
    ],
  },
  {
    id: 'guided',
    name: 'Guided fun dives',
    description: 'For certified divers looking for reef dives, a wreck trip, or time in the water after dark.',
    image: 'guided-dive-photo.webp',
    imageAlt: 'A diver swimming over a reef',
    offers: [
      { id: 'one-fun-dive', name: '1 fun dive', price: 45 },
      { id: 'two-fun-dives', name: '2 fun dives', price: 80 },
      { id: 'three-fun-dives', name: '3 fun dives', price: 110 },
      { id: 'five-fun-dives', name: '5 fun dives', price: 190 },
      { id: 'six-fun-dives', name: '6 fun dives', price: 210 },
      { id: 'akurala-wreck', name: '2 Akurala shipwreck dives', price: 120, preference: 'wreck' },
      { id: 'night-dive', name: '1 night dive', price: 70 },
    ],
  },
  {
    id: 'courses',
    name: 'Dive courses',
    description: 'Start with Open Water, progress to advanced training, or ask about first aid and professional pathways.',
    image: 'boat-entry-photo.webp',
    imageAlt: 'Divers about to enter the water from a boat',
    offers: [
      { id: 'freediver', name: 'Freediver', price: 299, from: true },
      { id: 'scuba-diver', name: 'Scuba Diver', price: 250, from: true },
      { id: 'open-water', name: 'Open Water Diver', price: 320, fee: 80 },
      { id: 'adventure-diver', name: 'Adventure Diver', price: 280, from: true },
      { id: 'advanced-open-water', name: 'Advanced Open Water Diver', price: 320, fee: 80 },
      { id: 'emergency-first-response', name: 'Emergency First Response (EFR)', price: 100 },
      { id: 'rescue-diver', name: 'Rescue Diver', price: 370, fee: 80 },
      { id: 'divemaster', name: 'Divemaster', price: 370, fee: 80 },
    ],
  },
  {
    id: 'surfing',
    name: 'Surf lessons',
    preference: 'surfing',
    description: 'Choose a timed lesson, a beginner or intermediate session, or private coaching.',
    offers: [
      { id: 'surf-90', name: '90-minute surf lesson', price: 30 },
      { id: 'surf-180', name: '3-hour surf lesson', price: 50 },
      { id: 'surf-beginner', name: 'Beginner lesson · 2 hours', price: 40 },
      { id: 'surf-intermediate', name: 'Intermediate lesson · 2 hours', price: 50 },
      { id: 'surf-private', name: 'Private coaching · 90 minutes', price: 80 },
    ],
  },
  {
    id: 'snorkeling',
    name: 'Snorkeling',
    preference: 'snorkeling',
    description: 'Spend a few hours over the reef or choose a half-day, full-day, or sunset trip.',
    offers: [
      { id: 'snorkel-short', name: 'Short snorkeling trip', price: 55 },
      { id: 'snorkel-2h', name: '2-hour snorkeling trip', price: 63 },
      { id: 'snorkel-3h', name: '3-hour snorkeling trip', price: 72 },
      { id: 'snorkel-half-day', name: 'Half-day snorkeling · 3–4 hours', price: 35 },
      { id: 'snorkel-full-day', name: 'Full-day snorkeling · 6–7 hours', price: 65 },
      { id: 'snorkel-sunset', name: 'Sunset snorkeling · 2–3 hours', price: 40 },
      { id: 'snorkel-guide', name: 'Snorkeling guide add-on', price: 10, unit: 'per person' },
    ],
  },
  {
    id: 'fishing',
    name: 'Fishing trips',
    preference: 'fishing',
    description: 'Choose a morning or evening trip, with two options for time on the water.',
    offers: [
      { id: 'fishing-morning-90', name: 'Morning trip · 90 minutes', price: 35 },
      { id: 'fishing-morning-150', name: 'Morning trip · 2½ hours', price: 50 },
      { id: 'fishing-evening-90', name: 'Evening trip · 90 minutes', price: 50 },
      { id: 'fishing-evening-150', name: 'Evening trip · 2½ hours', price: 60 },
    ],
  },
  {
    id: 'whale-watching',
    name: 'Whale watching',
    preference: 'whale-watching',
    description: 'Ask about a guided boat trip and share the number of adults and children in your group.',
    offers: [
      { id: 'whales-adult', name: 'Adult whale watching ticket', price: 55, unit: 'per person' },
      { id: 'whales-child', name: 'Child whale watching ticket · under 12', price: 30, unit: 'per person' },
    ],
  },
];

export const diveAreas = [
  {
    id: 'hikkaduwa',
    name: 'Hikkaduwa',
    coast: 'South coast',
    location: 'Hikkaduwa Beach, Sri Lanka',
    season: 'November to April',
    sites: [
      ['Coral Gardens', 'Shallow coral formations.'],
      ['Hikkaduwa Gala', 'A rocky site with varied marine life.'],
      ['Black Coral Point', 'A site known for black coral.'],
    ],
  },
  {
    id: 'trincomalee',
    name: 'Nilaveli',
    coast: 'East coast',
    location: 'Nilaveli Beach, Trincomalee, Sri Lanka',
    season: 'April to October',
    sites: [
      ['Pigeon Island', 'Coral reefs around a marine national park.'],
      ['Swami Rock', 'An area with underwater cliffs and marine life.'],
      ['HMS Hermes', 'A World War II aircraft carrier wreck.'],
    ],
  },
];

export function bookingContext(search, t = (key, values) => key.replace(/\{(\w+)\}/g, (_, name) => values[name])) {
  const params = new URLSearchParams(search);
  const group = packageGroups.find((item) => item.offers.some((offer) => offer.id === params.get('package')));
  const offer = group?.offers.find((item) => item.id === params.get('package'));
  const area = diveAreas.find((item) => item.id === params.get('area'));
  const notes = [
    offer && t('Package requested: {offer}', { offer: t(offer.name) }),
    area && t('Preferred dive area: {area}', { area: t(area.name) }),
  ].filter(Boolean).join('\n');
  return {
    notes,
    preference: offer ? offer.preference || group.preference || 'guidance' : area ? 'guidance' : '',
    experience: group?.preference ? 'not-scuba' : '',
  };
}
