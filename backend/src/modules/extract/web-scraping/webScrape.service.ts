// src/modules/extract/web-scraping/webScrape.service.ts

import { webScrapeQueue } from "../../../queue/webScrapeQueue";
import { WebScrapeRequest, WebScrapeResponse } from "./webScrape.types";

export async function startWebScraping(
  payload: WebScrapeRequest
): Promise<WebScrapeResponse> {
  const job = await webScrapeQueue.add("web-scrape-job", payload);

  // Convert job.id → string safely
  const jobId = job?.id !== undefined ? String(job.id) : "";

  return {
    success: true,
    message: "Web scrapping queued",
    jobId,
    data: payload,
  };
}
