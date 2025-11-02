// Type definitions for Find Your Passion app

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  phone?: string;
  preferences: UserPreferences;
  loyaltyPoints: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPreferences {
  categories: string[];
  priceRange: [number, number];
  locationRadius: number;
  notifications: NotificationSettings;
  theme: 'light' | 'dark' | 'auto';
}

export interface NotificationSettings {
  push: boolean;
  email: boolean;
  sms: boolean;
  bookings: boolean;
  promotions: boolean;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: Category;
  location: Location;
  images: string[];
  price: Price;
  duration: number; // in minutes
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
  host: Host;
  availability: Availability[];
  rating: number;
  reviewCount: number;
  capacity: number;
  includes: string[];
  requirements: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
  parentId?: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  city: string;
  country: string;
  postalCode: string;
}

export interface Price {
  amount: number;
  currency: string;
  type: 'per_person' | 'per_group' | 'per_hour';
  originalAmount?: number;
}

export interface Host {
  id: string;
  name: string;
  avatar?: string;
  bio?: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  languages: string[];
}

export interface Availability {
  id: string;
  startTime: Date;
  endTime: Date;
  spotsAvailable: number;
  spotsTotal: number;
  price?: Price;
}

export interface Booking {
  id: string;
  userId: string;
  activityId: string;
  activity: Activity;
  dateTime: Date;
  participants: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentMethod?: PaymentMethod;
  specialRequests?: string;
  qrCode?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'apple_pay' | 'google_pay';
  last4?: string;
  brand?: string;
}

export interface Review {
  id: string;
  userId: string;
  user: Pick<User, 'id' | 'name' | 'avatar'>;
  activityId: string;
  rating: number;
  comment: string;
  images?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SearchFilters {
  categories?: string[];
  priceRange?: [number, number];
  date?: Date;
  timeOfDay?: 'morning' | 'afternoon' | 'evening';
  duration?: [number, number]; // in minutes
  difficulty?: ('easy' | 'medium' | 'hard')[];
  location?: {
    latitude: number;
    longitude: number;
    radius: number; // in kilometers
  };
  sortBy?: 'relevance' | 'price' | 'rating' | 'distance' | 'date';
  sortOrder?: 'asc' | 'desc';
}

export interface SearchResult {
  activities: Activity[];
  totalCount: number;
  hasMore: boolean;
  nextCursor?: string;
}

export interface CartItem {
  activityId: string;
  activity: Activity;
  availabilityId: string;
  dateTime: Date;
  participants: number;
  price: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;
}

export interface Theme {
  colors: {
    primary: Record<string, string>;
    secondary: Record<string, string>;
    accent: Record<string, string>;
    neutral: Record<string, string>;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
    warning: string;
  };
  fonts: {
    family: string;
    sizes: Record<string, number>;
    weights: Record<string, string>;
  };
  spacing: Record<string, number>;
  borderRadius: Record<string, number>;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    hasMore?: boolean;
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  cursor?: string;
}

// WebSocket events for real-time updates
export interface WebSocketEvent {
  type: string;
  payload: any;
  timestamp: Date;
}

export interface BookingUpdateEvent extends WebSocketEvent {
  type: 'booking_update';
  payload: {
    bookingId: string;
    status: Booking['status'];
    spotsAvailable: number;
  };
}

export interface ActivityUpdateEvent extends WebSocketEvent {
  type: 'activity_update';
  payload: {
    activityId: string;
    availability: Availability[];
  };
}
