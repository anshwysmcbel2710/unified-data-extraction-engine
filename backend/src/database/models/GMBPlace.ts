// src/database/models/GMBPlace.ts

import mongoose, { Schema, Document } from "mongoose";
import { BaseExtractorFields } from "./BaseExtractorFields";

export interface IGMBPlace extends Document {
  businessId: string;
  name: string;
  address?: string;
  phone?: string;
  website?: string;
  verified: boolean;
  categories: string[];
  postsCount?: number;

  // Base extractor fields
  listId?: string;
  keyword?: string;
  source: string;
  jobId: string;
  rawHtml?: string;
  scrapedAt?: Date;
}

const GMBPlaceSchema = new Schema<IGMBPlace>(
  {
    businessId: { type: String, required: true, index: true },

    name: { type: String, required: true },
    address: { type: String },

    phone: { type: String },
    website: { type: String },

    verified: { type: Boolean, default: false },

    categories: { type: [String], default: [] },

    postsCount: { type: Number },

    // Merge base extractor reusable fields
    ...BaseExtractorFields
  },
  { timestamps: true }
);

// Prevent duplicates per source (Google Maps, GMB, Web Scrape)
GMBPlaceSchema.index({ businessId: 1, source: 1 }, { unique: true });

// ❗ Explicit collection name to guarantee correct namespace
export const GMBPlace = mongoose.model<IGMBPlace>(
  "GMBPlace",
  GMBPlaceSchema,
  "gmbplaces"
);
