export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'provider' | 'admin';
  avatar?: string;
  location?: {
    type: string;
    coordinates: number[];
    address?: string;
  };
}

export interface Service {
  _id?: string;
  type: string;
  name: string;
  duration: number;
  price: number;
  description?: string;
}

export interface ServiceProvider {
  _id: string;
  userId: User;
  businessName: string;
  businessType: 'salon' | 'individual' | 'spa' | 'mobile';
  description: string;
  services: Service[];
  location: {
    type: string;
    coordinates: number[];
    address: string;
    city?: string;
    state?: string;
    zipCode?: string;
  };
  availability: {
    [key: string]: {
      start: string;
      end: string;
      available: boolean;
    };
  };
  rating: number;
  totalReviews: number;
  images: string[];
  isMobile: boolean;
  serviceRadius: number;
  isVerified: boolean;
  isActive: boolean;
  distance?: number;
}

export interface Booking {
  _id: string;
  customerId: User;
  providerId: ServiceProvider;
  service: Service;
  appointmentDate: string;
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';
  location: {
    type: string;
    coordinates: number[];
    address: string;
  };
  notes: string;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentMethod: 'card' | 'cash' | 'digital_wallet';
  rating?: number;
  review?: string;
  createdAt: string;
  updatedAt: string;
}

