export interface Destination {
  id?: number;
  country: string;
  capital: string;
  region: string;
  population: number;
  currency: string;
  flagUrl: string;
  countryCode: string;
  inWishlist?: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
