// src/database/models/WebScrapeResult.ts

import mongoose, { Schema, Document } from "mongoose";
import { BaseExtractorFields } from "./BaseExtractorFields";

export interface IWebScrapeResult extends Document {
  url: string;
  extractedData?: Record<string, any>;
  htmlSnapshot?: string;
  statusCode?: number;

  // Base fields
  listId?: string;
  keyword?: string;
  source?: string;
  jobId?: string;
  rawHtml?: string;
  scrapedAt?: Date;
}

const WebScrapeResultSchema = new Schema<IWebScrapeResult>(
  {
    url: { type: String, required: true },

    extractedData: { type: Schema.Types.Mixed, default: {} },

    htmlSnapshot: { type: String },

    statusCode: { type: Number },

    // Merge in the shared extractor fields (listId, keyword, source, jobId, scrapedAt, rawHtml)
    ...BaseExtractorFields,
  },
  { timestamps: true }
);

// Unique index → prevents duplicates for same URL & source
WebScrapeResultSchema.index({ url: 1, source: 1 }, { unique: true });

// Explicit collection name ensures proper storage location
export const WebScrapeResult = mongoose.model<IWebScrapeResult>(
  "WebScrapeResult",
  WebScrapeResultSchema,
  "webscraperesults"
);
