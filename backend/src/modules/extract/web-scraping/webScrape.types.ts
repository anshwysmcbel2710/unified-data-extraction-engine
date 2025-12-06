// Request body passed from API → Queue
export interface WebScrapeRequest {
  url: string;                // required for MongoDB schema
  selectors?: string[];       // optional extraction targets
  listId?: string;            // for grouping results
}

// Raw output returned directly by scraper function
export interface WebScrapeRawResult {
  url: string;                // required by schema + worker
  html?: string;              // optional full-page snapshot
  extractedData?: Record<string, any>; // extracted selector data
  statusCode?: number;        // response status
}

// Final response sent back via API
export interface WebScrapeResponse {
  jobId: string;
  success: boolean;
  message: string;
  data: WebScrapeRequest;     // echo back request
}
