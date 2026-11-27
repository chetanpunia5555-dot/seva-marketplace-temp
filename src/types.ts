export type ServiceCategory =
  | 'Cleaning'
  | 'Plumbing'
  | 'Electrical'
  | 'Carpentry'
  | 'Painting'
  | 'Milk Delivery'
  | 'Cooking'
  | 'Gardening'
  | 'Appliance Repair'
  | 'Other';

export interface Provider {
  id: string;
  name: string;
  phone: string;
  email: string;
  category: ServiceCategory;
  title: string;
  description: string;
  price: number; // per hour or per job
  priceType: 'per_hour' | 'per_job';
  experience: number; // years
  location: string;
  rating: number;
  reviews: number;
  available: boolean;
  avatar: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  providerId: string;
  providerName: string;
  category: ServiceCategory;
  customerName: string;
  customerPhone: string;
  address: string;
  date: string;
  time: string;
  notes: string;
  status: 'pending' | 'accepted' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'provider';
}
