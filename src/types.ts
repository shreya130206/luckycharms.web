export type ProductCategory = 
  | 'all'
  | 'mugs'
  | 'bowls'
  | 'plates'
  | 'vases'
  | 'planters'
  | 'home-decor'
  | 'oddities'
  | 'new-in'
  | 'candle-holders'
  | 'tableware'
  | 'sculptures'
  | 'home-objects';

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  collection?: string;
  images: string[];
  thumbnail: string;
  material: string;
  dimensions: string;
  capacity?: string;
  careInstructions: string;
  stock: number;
  isNew?: boolean;
  isFeatured?: boolean;
  isLimitedEdition?: boolean;
  rating: number;
  reviewsCount: number;
  badge?: 'NEW' | 'HANDMADE' | 'ONE OF ONE' | 'LIMITED' | 'STUDIO FAVOURITE' | 'SOLD OUT' | 'VIRAL HIT' | 'BESTSELLER' | 'TRIO PACK';
  color: string;
  moodTag?: string;
}

export interface Workshop {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  images: string[];
  price: number;
  duration: string;
  difficulty: 'Beginner Friendly' | 'All Levels' | 'Intermediate' | 'Kids & Teens' | 'Couples';
  location: string;
  instructor: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
  };
  availableDates: string[];
  availableTimes: string[];
  capacity: number;
  remainingSeats: number;
  materialsIncluded: string[];
  whatToBring: string[];
  whatYouWillMake: string;
  cancellationPolicy: string;
  isPopular?: boolean;
}

export interface Artist {
  id: string;
  name: string;
  handle: string;
  title: string;
  avatar: string;
  studioImage: string;
  quote: string;
  bio: string;
  favoritePiece: string;
  playlistPick: string;
  philosophy: string;
  socialUrl: string;
}

export interface CommunityCreation {
  id: string;
  creatorName: string;
  handle: string;
  image: string;
  title: string;
  caption: string;
  likes: number;
  workshopAttended?: string;
  shapeClass: 'blob-shape-1' | 'blob-shape-2' | 'blob-shape-3' | 'scallop-card' | 'rounded-3xl';
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  coverImage: string;
  excerpt: string;
  content: string[];
  pullQuote?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  customization?: {
    notes?: string;
    giftWrap?: boolean;
  };
}

export interface BookingDetails {
  bookingId: string;
  workshop: Workshop;
  date: string;
  time: string;
  participants: number;
  totalPrice: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  specialRequests?: string;
  paymentMethod: 'upi' | 'card' | 'netbanking';
  bookedAt: string;
}

export interface CustomCeramicDesign {
  shape: 'wavy-mug' | 'blob-vase' | 'chubby-planter' | 'sculptural-holder' | 'cloud-dish';
  colorName: string;
  colorHex: string;
  expression: 'sleepy' | 'derpy' | 'moody' | 'wobbly-wink' | 'pure-joy' | 'none';
  feature: 'mushroom-knob' | 'wavy-handles' | 'polka-dots' | 'star-decals' | 'none';
  customText: string;
}
