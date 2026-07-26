// Three fixed arrangements — one per palette. No real matching logic (per brief);
// the quiz answers are cosmetic and we simply round-robin / pick from these three.

const IMG = '/assets/images'

export const PALETTES = [
  {
    id: 'sweet-pink-white',
    name: 'Sweet Pink & White',
    image: `${IMG}/bouquet-sweet-pink-white.png`,
    // CSS filter applied to the bouquet PNG to lean the arrangement toward this palette
    filter: 'none',
    swatch: ['#f7c9d3', '#ffffff', '#e88ba0'],
    blurb:
      'Soft blush tulips and pure white lilies — tender, gentle, quietly romantic.',
    flowers: [
      { name: 'Pink Tulip', meaning: 'Care and warm affection' },
      { name: 'White Lily', meaning: 'Purity and devotion' },
      { name: 'Ranunculus', meaning: 'You are radiant' },
      { name: 'Eucalyptus', meaning: 'Calm and protection' },
    ],
  },
  {
    id: 'thumbelina',
    name: 'Thumbelina',
    image: `${IMG}/bouquet-thumbelina.png`,
    filter: 'none',
    swatch: ['#c98fb0', '#8a5a7a', '#e7b3ca'],
    blurb:
      'Playful, storybook blooms in dusky mauves — whimsical and full of character.',
    flowers: [
      { name: 'Lisianthus', meaning: 'Lasting bond and gratitude' },
      { name: 'Spray Rose', meaning: 'Grace and gentleness' },
      { name: 'Astilbe', meaning: 'I will always be here' },
      { name: 'Dusty Miller', meaning: 'Comfort and steadiness' },
    ],
  },
  {
    id: 'strawberry-matcha',
    name: 'Strawberry Matcha',
    // Asset not delivered yet — reuse the sweet-pink PNG and re-tint with a filter
    // as a stand-in so the palette still visibly re-skins the bouquet.
    image: `${IMG}/bouquet-sweet-pink-white.png`,
    placeholder: true,
    filter: 'hue-rotate(75deg) saturate(1.15)',
    swatch: ['#e2607a', '#8faa5e', '#f2d0d8'],
    blurb:
      'Berry-red blooms cut with soft matcha greens — fresh, sweet, a little unexpected.',
    flowers: [
      { name: 'Red Ranunculus', meaning: 'Deep, glowing affection' },
      { name: 'Pistachio Carnation', meaning: 'Fascination and joy' },
      { name: 'Sweet Pea', meaning: 'Blissful pleasure' },
      { name: 'Italian Ruscus', meaning: 'Endurance and green calm' },
    ],
  },
]

// Small pool used by the "swap this flower" control on the edit screen.
export const SWAP_POOL = [
  { name: 'Peony', meaning: 'Romance and prosperity' },
  { name: 'Garden Rose', meaning: 'Love in full bloom' },
  { name: 'Freesia', meaning: 'Trust and friendship' },
  { name: 'Baby’s Breath', meaning: 'Everlasting love' },
  { name: 'Anemone', meaning: 'Anticipation' },
  { name: 'Stock', meaning: 'A bond of affection' },
  { name: 'Waxflower', meaning: 'Patient love' },
  { name: 'Snapdragon', meaning: 'Grace under pressure' },
]

// The sender-side quiz. Q1/Q2 multiple choice, Q3/Q4 free text (with mic).
export const QUIZ = [
  {
    id: 'recipient',
    type: 'choice',
    prompt: 'Who are these flowers for?',
    options: ['A family member', 'A partner', 'A dear friend', 'Someone new'],
  },
  {
    id: 'occasion',
    type: 'choice',
    prompt: 'What’s the occasion?',
    options: ['Just because', 'A birthday', 'An apology', 'A celebration'],
  },
  {
    id: 'meaning',
    type: 'text',
    prompt: 'What does this person mean to you?',
    placeholder:
      'Say or type a few lines… what they’ve done for you, a memory, why they matter.',
  },
  {
    id: 'describe',
    type: 'text',
    prompt: 'Describe who they are.',
    placeholder:
      'Their spirit, their colours, the little things that make them, them.',
  },
]
