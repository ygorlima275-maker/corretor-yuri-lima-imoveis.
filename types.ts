export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  type: 'sale' | 'rent';
  bedrooms: number;
  bathrooms: number;
  area: number; // in m²
  description: string;
  imageUrl: string;
  featured: boolean;
  createdAt: number;
}

export interface Delivery {
  id: string;
  title: string;
  clientName: string;
  date: string;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  mediaUrl2?: string;
  description?: string;
  description2?: string;
}

export interface SiteSettings {
  logoUrl: string;
  contactPhone: string;
  whatsapp: string;
  email: string;
  facebookUrl?: string;
  instagramUrl?: string;
  aboutText: string;
}

export const PROPERTY_TYPES = [
  { value: 'sale', label: 'Venda' },
  { value: 'rent', label: 'Aluguel' }
];