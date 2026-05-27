/**
 * Типы для каталога промышленного оборудования
 */

export type Language = 'ru' | 'kz' | 'en';

export interface Product {
  id: string;
  sku: string; // Артикул
  name: string;
  description?: string;
  category: string;
  subcategory?: string;
  
  // Технические характеристики
  specifications: Specification[];
  
  // Производитель
  manufacturer: {
    name: string;
    country: string;
    type: 'russian' | 'import' | 'eaes';
  };
  
  // Статус поставки
  availability: {
    status: 'in_stock' | 'on_order' | 'discontinued';
    warehouse?: string; // Склад РФ
    leadTime?: string; // Срок поставки (напр. "4-6 недель")
    quantity?: number;
  };
  
  // Цены
  pricing: {
    currency: 'RUB' | 'USD' | 'EUR' | 'KZT';
    price?: number;
    priceOnRequest: boolean;
  };
  
  // Изображения
  images: ProductImage[];
  
  // Документы
  documents: Document[];
  
  // Отрасли применения
  industries: Industry[];
  
  // SEO
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
  
  createdAt: Date;
  updatedAt: Date;
}

export interface Specification {
  name: string;
  value: string | number;
  unit?: string;
  category?: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  isPrimary?: boolean;
}

export interface Document {
  id: string;
  name: string;
  type: 'specification' | 'certificate' | 'manual' | 'datasheet' | 'contract_template';
  url: string;
  language: Language;
  size?: number; // bytes
}

export type Industry = 
  | 'oil_gas'       // Нефтегаз
  | 'chemical'      // Химия
  | 'metallurgy'    // Металлургия
  | 'energy'        // Энергетика
  | 'manufacturing'; // Производство

export interface Category {
  id: string;
  slug: string;
  name: string;
  nameKz?: string;
  nameEn?: string;
  description?: string;
  icon?: string;
  subcategories?: Subcategory[];
  parentId?: string;
}

export interface Subcategory {
  id: string;
  slug: string;
  name: string;
  nameKz?: string;
  nameEn?: string;
}

export interface FilterState {
  industry: Industry[];
  category: string[];
  manufacturerType: ('russian' | 'import' | 'eaes')[];
  specifications: Record<string, string[]>;
  availability: ('in_stock' | 'on_order')[];
  priceRange: {
    min: number;
    max: number;
  };
}

export interface SortOption {
  value: string;
  label: string;
  field: string;
  order: 'asc' | 'desc';
}

export interface ComparisonItem {
  product: Product;
  addedAt: Date;
}

export interface TenderRequest {
  organizer: string;
  tenderNumber: string;
  deadline: Date;
  description: string;
  attachments?: File[];
  contactEmail: string;
  contactPhone: string;
}

export interface QuoteRequest {
  productId: string;
  productName: string;
  quantity: number;
  deliveryCity: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  companyName?: string;
  inn?: string; // ИНН для юрлиц
  comment?: string;
}

export interface LogisticsCalculation {
  originCity: string;
  destinationCity: string;
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  estimatedDays: number;
  estimatedCost: number;
  currency: string;
}

export interface Office {
  id: string;
  city: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  workingHours: string;
}

export interface Manager {
  id: string;
  name: string;
  position: string;
  specialization: Industry[];
  phone: string;
  email: string;
  photo?: string;
  telegram?: string;
  whatsapp?: string;
}
