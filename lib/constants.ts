import type { ArtStyle, Product, PricingOption, FrameOption } from './types'

export type ProductCategory = 'pets' | 'family' | 'kids'

export const PRODUCT_CATEGORIES = [
  { id: 'pets' as const, label: 'Pets', icon: 'paw' },
  { id: 'family' as const, label: 'Family', icon: null },
  { id: 'kids' as const, label: 'Kids', icon: null, isNew: true },
]

export const PRODUCTS: Product[] = [
  {
    id: 'be-my-valentine',
    name: 'Be My Valentine',
    description: 'A romantic dinner date with champagne and cupcakes',
    image: '/products/valentine.jpg',
    category: 'pets',
    exampleImages: [
      '/examples/valentine-1.jpg',
      '/examples/valentine-2.jpg',
      '/examples/valentine-3.jpg',
    ],
  },
  {
    id: 'cocktail-hour',
    name: 'Cocktail Hour',
    description: 'Elegant lounging with a martini',
    image: '/products/cocktail.jpg',
    category: 'pets',
    exampleImages: [
      '/examples/cocktail-1.jpg',
      '/examples/cocktail-2.jpg',
      '/examples/cocktail-3.jpg',
    ],
  },
  {
    id: 'the-oyster-hour',
    name: 'The Oyster Hour',
    description: 'Luxurious dining with oysters and champagne',
    image: '/products/oyster.jpg',
    category: 'pets',
    exampleImages: [
      '/examples/oyster-1.jpg',
      '/examples/oyster-2.jpg',
      '/examples/oyster-3.jpg',
    ],
  },
  {
    id: 'the-toast',
    name: 'The Toast',
    description: 'A smug celebration with raised glass',
    image: '/products/toast.jpg',
    category: 'pets',
    exampleImages: [
      '/examples/toast-1.jpg',
      '/examples/toast-2.jpg',
      '/examples/toast-3.jpg',
    ],
  },
  {
    id: 'the-disco-room',
    name: 'The Disco Room',
    description: 'Funky vibes with a disco ball twist',
    image: '/products/disco.jpg',
    category: 'pets',
    exampleImages: [
      '/examples/disco-1.jpg',
      '/examples/disco-2.jpg',
      '/examples/disco-3.jpg',
    ],
  },
  {
    id: 'the-pizza-party',
    name: 'The Pizza Party',
    description: 'A playful feast with pizza and soda',
    image: '/products/pizza.jpg',
    category: 'pets',
    exampleImages: [
      '/examples/pizza-1.jpg',
      '/examples/pizza-2.jpg',
      '/examples/pizza-3.jpg',
    ],
  },
  {
    id: 'bath-time',
    name: 'Bath Time',
    description: 'Spa-day luxury with sunglasses and a martini',
    image: '/products/bath.jpg',
    category: 'pets',
    exampleImages: [
      '/examples/bath-1.jpg',
      '/examples/bath-2.jpg',
      '/examples/bath-3.jpg',
    ],
  },
  {
    id: 'beauty-sleep',
    name: 'Beauty Sleep',
    description: 'Luxurious slumber in silk and satin',
    image: '/products/sleep.jpg',
    category: 'pets',
    exampleImages: [
      '/examples/sleep-1.jpg',
      '/examples/sleep-2.jpg',
      '/examples/sleep-3.jpg',
    ],
  },
  {
    id: 'the-flower-bed',
    name: 'The Flower Bed',
    description: 'Peaceful slumber in a garden of flowers',
    image: '/products/flower.jpg',
    category: 'pets',
    exampleImages: [
      '/examples/flower-1.jpg',
      '/examples/flower-2.jpg',
      '/examples/flower-3.jpg',
    ],
  },
  {
    id: 'the-steak-dinner',
    name: 'The Steak Dinner',
    description: 'Prime cuts & smooth sips',
    image: '/products/steak.jpg',
    category: 'pets',
    exampleImages: [
      '/examples/steak-1.jpg',
      '/examples/steak-2.jpg',
      '/examples/steak-3.jpg',
    ],
    customText: {
      uploadHeadline: "Ready For Your Pet's Prime Cut Moment?",
      uploadSubheadline: 'Upload your pet photo to begin',
    },
  },
  {
    id: 'the-clawfoot-spa',
    name: 'The Clawfoot Spa',
    description: 'Luxurious relaxation in a vintage pink bathtub',
    image: '/products/spa.jpg',
    category: 'pets',
    exampleImages: [
      '/examples/spa-1.jpg',
      '/examples/spa-2.jpg',
      '/examples/spa-3.jpg',
    ],
  },
  // Family category products (placeholder)
  {
    id: 'family-dinner',
    name: 'Family Dinner',
    description: 'A heartwarming family gathering',
    image: '/products/family-dinner.jpg',
    category: 'family',
    exampleImages: [
      '/examples/family-dinner-1.jpg',
      '/examples/family-dinner-2.jpg',
      '/examples/family-dinner-3.jpg',
    ],
    customText: {
      uploadHeadline: 'The Whole Family. One Masterpiece.',
      uploadSubheadline: 'Upload a family photo to create your portrait',
    },
  },
  {
    id: 'family-portrait',
    name: 'Classic Portrait',
    description: 'Timeless family portrait style',
    image: '/products/family-portrait.jpg',
    category: 'family',
    exampleImages: [
      '/examples/family-portrait-1.jpg',
      '/examples/family-portrait-2.jpg',
      '/examples/family-portrait-3.jpg',
    ],
    customText: {
      uploadHeadline: 'The Whole Family. One Masterpiece.',
      uploadSubheadline: 'Capture your family in a timeless art piece',
    },
  },
  // Kids category products (placeholder)
  {
    id: 'kids-adventure',
    name: 'Little Adventurer',
    description: 'Magical adventure for little ones',
    image: '/products/kids-adventure.jpg',
    category: 'kids',
    exampleImages: [
      '/examples/kids-adventure-1.jpg',
      '/examples/kids-adventure-2.jpg',
      '/examples/kids-adventure-3.jpg',
    ],
    customText: {
      uploadHeadline: 'Create a Beautiful Portrait of Your Child',
      uploadSubheadline: 'Turn their photo into a magical masterpiece',
    },
  },
  {
    id: 'kids-princess',
    name: 'Royal Dreams',
    description: 'Every child is royalty',
    image: '/products/kids-princess.jpg',
    category: 'kids',
    exampleImages: [
      '/examples/kids-princess-1.jpg',
      '/examples/kids-princess-2.jpg',
      '/examples/kids-princess-3.jpg',
    ],
    customText: {
      uploadHeadline: 'Create a Beautiful Portrait of Your Child',
      uploadSubheadline: 'Every child deserves to feel like royalty',
    },
  },
]

export const ART_STYLES: ArtStyle[] = [
  {
    id: 'classic-oil',
    name: 'Classic Oil',
    description: 'Timeless oil painting style with rich textures',
    image: '/styles/classic-oil.jpg',
    promptTemplate: {
      system: 'You are an expert classical oil painter. Create artwork in the style of Renaissance masters with rich, warm colors and dramatic lighting.',
      user: 'Transform this pet photo into a classical oil painting portrait. Use rich textures, warm earth tones, and dramatic chiaroscuro lighting. The pet should appear noble and dignified.',
    },
  },
  {
    id: 'modern-editorial',
    name: 'Modern Editorial',
    description: 'Contemporary magazine-style editorial portraits',
    image: '/styles/modern-editorial.jpg',
    promptTemplate: {
      system: 'You are a high-fashion editorial photographer and digital artist. Create polished, magazine-worthy imagery.',
      user: 'Transform this pet photo into a modern editorial portrait. Use clean lines, sophisticated color grading, and contemporary styling. The pet should look like a fashion model.',
    },
  },
  {
    id: 'whimsical-pop',
    name: 'Whimsical Pop',
    description: 'Fun and colorful pop art with playful vibes',
    image: '/styles/whimsical-pop.jpg',
    promptTemplate: {
      system: 'You are a pop art master inspired by Warhol and Lichtenstein. Create vibrant, playful artwork.',
      user: 'Transform this pet photo into a whimsical pop art portrait. Use bold colors, fun patterns, and playful elements. The pet should look charming and full of personality.',
    },
  },
]

export const PRICING_OPTIONS: PricingOption[] = [
  {
    id: 'digital',
    name: 'Instant Digital Masterpiece',
    size: 'High-Resolution',
    price: 29,
    originalPrice: 39,
    description: 'Ready to download in seconds',
    features: ['No Watermark', 'Instant Download', 'High-Resolution Portrait'],
    category: 'digital',
    popular: true,
  },
  {
    id: 'print-12x18',
    name: 'Poster Print',
    size: '12x18"',
    price: 45,
    originalPrice: 59,
    description: 'Archival-quality print designed to last a lifetime.',
    features: ['Museum-quality paper', 'Fade-resistant inks', 'Ready to frame or hang'],
    category: 'print',
  },
  {
    id: 'canvas-12x18',
    name: 'Canvas',
    size: '12x18"',
    price: 85,
    originalPrice: 111,
    description: 'Gallery-wrapped canvas with professional quality — ready to hang.',
    features: ['Gallery-wrapped canvas', 'Professional quality', 'Ready to hang'],
    category: 'canvas',
  },
]

export const PRINT_SIZES = [
  { id: '12x18', label: '12x18"', priceModifier: 0 },
  { id: '18x24', label: '18x24"', priceModifier: 50 },
  { id: '24x36', label: '24x36"', priceModifier: 100 },
]

export const FRAME_OPTIONS: FrameOption[] = [
  { id: 'none', name: 'No Frame', priceMultiplier: 1 },
  { id: 'white', name: 'White Frame', priceMultiplier: 1.35, swatchImage: '/images/swatch-frame-white-80x80-crop-center.webp' },
  { id: 'black', name: 'Black Frame', priceMultiplier: 1.35, swatchImage: '/images/swatch-frame-black-80x80-crop-center.webp' },
  { id: 'walnut', name: 'Walnut Frame', priceMultiplier: 1.35, swatchImage: '/images/swatch-frame-walnut-80x80-crop-center.webp' },
  { id: 'birch', name: 'Birch Frame', priceMultiplier: 1.35, swatchImage: '/images/swatch-frame-birch-80x80-crop-center.webp' },
]

export const CANVAS_FRAME_OPTIONS: FrameOption[] = [
  { id: 'none', name: 'Stretched Canvas', priceMultiplier: 1 },
  { id: 'white', name: 'White Frame', priceMultiplier: 1.40, swatchImage: '/images/swatch-frame-white-80x80-crop-center.webp' },
  { id: 'black', name: 'Black Frame', priceMultiplier: 1.40, swatchImage: '/images/swatch-frame-black-80x80-crop-center.webp' },
  { id: 'walnut', name: 'Walnut Frame', priceMultiplier: 1.40, swatchImage: '/images/swatch-frame-walnut-80x80-crop-center.webp' },
]

export const UPLOAD_GUIDANCE_TEXTS = [
  'Use a Well-Lit Photo',
  'Eye Level Angle',
  'Face and Body in Frame',
  'Good lighting for everyone',
]

export const GENERATION_MESSAGES = [
  'Analyzing your photo...',
  'Detecting unique features...',
  'Applying the Pet Canvas Art style...',
  'Painting initial layers...',
  'Building depth and texture...',
  'Let the magic happen...',
  'Refining brushwork...',
  'Adding final touches...',
  'Almost there...',
]

export const CONSENT_VERSION = '1.0.0'

export const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
export const ACCEPTED_FILE_TYPES = ['image/jpeg', 'image/png']
