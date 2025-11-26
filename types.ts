import { LucideIcon } from 'lucide-react';

// FIX: Add TruckType enum used in SearchBar.tsx and constants.ts
export enum TruckType {
  PICKUP = 'Pickup',
  BOX = 'Box',
  VAN = 'Van',
  SEMI = 'Semi',
  FLATBED = 'Flatbed',
}

export interface NavItem {
  label: string;
  path: string;
}

// Replaced the old Truck interface to match the data structure used in Fleet.tsx.
export interface Truck {
  id: number;
  name: string;
  type: string;
  tag: string;
  imageUrl: string;
  description: string;
  features: string[];
  specs: {
    engine: string;
    transmission: string;
    payload: string;
    dimensions: string;
  };
}


export interface Testimonial {
  id: number;
  name: string;
  company: string;
  text: string;
  rating: number;
}

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface BookingData {
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  cargoType: string;
  weight: string;
}

export interface User {
  id: string;
  name: string;
  // Personal Info
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  addressLine1?: string;
  addressLine2?: string;
  
  // Company Info
  company: string;
  companyType?: string;
  employeeCount?: string;
  ownerName?: string;
  ceoName?: string;
  headquarters?: string;
  role?: 'user' | 'admin';

  // Wallet
  walletBalance: number;
  walletId?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  isLoading: boolean;
  updateProfile: (data: Partial<User>) => void;
  deductBalance: (amount: number) => boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
