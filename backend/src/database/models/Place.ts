// src/database/models/Place.ts

import mongoose, { Schema, Document } from "mongoose";
import { BaseExtractorFields } from "./BaseExtractorFields";

export interface IPlace extends Document {
  placeId: string;
  name: string;
  address: string;
  phone?: string;
  website?: string;
  rating?: number;
  totalReviews?: number;
  location?: { lat?: number; lng?: number };
  types?: string[];
  openingHours?: string[];
  googleUrl?: string;

  // Base extractor fields
  listId?: string;
  keyword?: string;
  source?: string;
  jobId?: string;
  rawHtml?: string;
  scrapedAt?: Date;
}

const PlaceSchema = new Schema<IPlace>(
  {
    placeId: { type: String, required: true, index: true },

    name: { type: String, required: true },
    address: { type: String, required: true },

    phone: { type: String },
    website: { type: String },

    rating: { type: Number },
    totalReviews: { type: Number },

    location: {
      lat: { type: Number, required: false },
      lng: { type: Number, required: false },
    },

    types: { type: [String], default: [] },
    openingHours: { type: [String], default: [] },

    googleUrl: { type: String },

    // Merge reusable base fields (listId, keyword, source, jobId, etc.)
    ...BaseExtractorFields,
  },
  { timestamps: true }
);

// Composite unique index to prevent duplicates across sources
PlaceSchema.index({ placeId: 1, source: 1 }, { unique: true });

// Explicit collection name to guarantee correct namespace
export const Place = mongoose.model<IPlace>("Place", PlaceSchema, "places");
