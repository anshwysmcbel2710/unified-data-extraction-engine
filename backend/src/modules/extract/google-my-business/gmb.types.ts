// GMB types
export interface GMBExtractRequest {
  keyword: string;
  city?: string;
  maxResults: number;
  listId?: string;
}

export interface GMBRawResult {
  businessId: string;
  name: string;
  categories: string[];
  address?: string;
  phone?: string;
  website?: string;
  verified: boolean;
  postsCount?: number;
}

export interface GMBExtractResponse {
  jobId: string;
  success: boolean;
  message: string;
  data: any;
}
