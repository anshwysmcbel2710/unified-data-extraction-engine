// src/modules/extract/google-maps/types.ts

export interface GoogleMapsExtractRequest {
  keyword: string;
  location: string;
  maxResults: number;
  listId?: string | null;
}

export interface GoogleMapsRawPlace {
  placeId: string;
  name: string;
  address: string;
  phone?: string;
  website?: string;
  rating?: number;
  totalReviews?: number;
  location?: {
    lat: number;
    lng: number;
  };
  categories?: string[];
  openingHours?: string[];
  googleUrl?: string;
}

export interface GoogleMapsExtractResponse {
  jobId: string;
  success: boolean;
  message: string;
  data?: any;
}
