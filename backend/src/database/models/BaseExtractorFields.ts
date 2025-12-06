// src/database/models/BaseExtractorFields.ts

export const BaseExtractorFields = {
  listId: { type: String, required: false },
  keyword: { type: String },

  // Identifies which extractor this record belongs to
  source: { type: String, required: true },  

  // The BullMQ job ID
  jobId: { type: String, required: true },

  // Raw HTML (only for scraper-based extractors)
  rawHtml: { type: String },

  scrapedAt: { type: Date, default: Date.now }
};
