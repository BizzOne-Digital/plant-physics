export interface PublicProduct {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  priceInMinorUnits: number;
  currency: string;
  images: string[];
  ingredients: string[];
  directions: string;
  safetyInformation: string;
  stock: number;
  featured: boolean;
  isDemo: boolean;
  comingSoon: boolean;
}

export type ProductSort = "featured" | "price-asc" | "price-desc" | "name-asc" | "name-desc";

export interface ProductQuery {
  q?: string;
  category?: string;
  min?: number;
  max?: number;
  sort?: ProductSort;
  page?: number;
}

export interface ProductPage {
  items: PublicProduct[];
  total: number;
  page: number;
  pageCount: number;
}

export type ApiResult<T = undefined> =
  | { ok: true; data: T; message?: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };
