export const ticketTiers = [
  {
    id: 'bronze',
    name: 'Bronze Pass',
    price: 'R250',
    tagline: 'Festival entry & street food tastings',
    description:
      'Explore local Cape Town food stalls, live music stages, and market vendors across the festival grounds.',
    perks: [
      'Full-day festival entry',
      '2 tasting tokens included',
      'Access to main stage & market stalls'
    ],
    featured: false
  },
  {
    id: 'silver',
    name: 'Silver Tasting Pass',
    price: 'R550',
    tagline: 'Most popular • Tastings + chef demos',
    description:
      'Enjoy extra tasting tokens, reserved seating at live cooking demos, and a fast-track entry lane.',
    perks: [
      'Priority festival entry',
      '6 tasting tokens included',
      'Reserved live chef demo seating',
      'Complimentary festival tote bag'
    ],
    featured: true
  },
  {
    id: 'gold',
    name: 'Gold Chef VIP Pass',
    price: 'R1,100',
    tagline: 'VIP lounge, wine pairings & meet-the-chefs',
    description:
      'Unwind in the shaded VIP lounge with curated Cape wine pairings, gourmet platters, and chef meet-and-greets.',
    perks: [
      'VIP fast-track entry & lounge access',
      'Curated wine & craft drink pairings',
      'Chef tasting table & Q&A session',
      'Dedicated VIP parking & gift box'
    ],
    featured: false
  }
]