// src/queue/extractWorker.ts
import dotenv from "dotenv";
dotenv.config();

import { Worker, WorkerOptions } from "bullmq";
import { scrapeGoogleMaps } from "../modules/extract/google-maps/googleMaps.scraper";
import { Place } from "../database/models/Place";
import { connectMongoDB } from "../database/mongo";

const redisConnection = {
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: Number(process.env.REDIS_PORT) || 6379,
  // Optional password support
  password: process.env.REDIS_PASSWORD || undefined,
};

// If the file is executed directly (node / ts-node src/queue/extractWorker.ts)
// connect to MongoDB here. If this module is imported, we assume the importer
// (e.g. server.ts) already initialized DB to avoid duplicate connections.
if (require.main === module) {
  (async () => {
    try {
      await connectMongoDB();
      console.log("✅ Extract worker: MongoDB connection established (direct run).");
    } catch (err) {
      console.error("❌ Extract worker: Failed to connect MongoDB:", err);
      // If DB connection fails for a direct worker run, exit so operator can fix it.
      process.exit(1);
    }
  })();
}

// Worker options
const workerOptions: WorkerOptions = {
  connection: redisConnection,
  // You can tune concurrency here (default is 1). Example:
  // concurrency: Number(process.env.EXTRACT_WORKER_CONCURRENCY) || 2,
};

// Create the worker (this will always create the Worker instance).
// If the process was started via server (server.ts imported queue), server
// should be the one to connect DB — that avoids duplicate DB connect logs.
// If you start this file directly, above IIFE already ensured DB connect.
export const extractWorker = new Worker(
  "google-maps-queue",

  async (job) => {
    console.log("📍 Processing Google Maps Job:", job.data);

    try {
      const results = await scrapeGoogleMaps(job.data);

      let saved = 0;
      for (const r of results) {
        try {
          await Place.updateOne(
            { placeId: r.placeId },
            {
              ...r,
              source: "google-maps",
              jobId: String(job.id),
              scrapedAt: new Date(),
            },
            { upsert: true }
          );
          saved++;
        } catch (innerErr: any) {
          // per-record save error — log and continue
          console.error("❌ Error saving place (placeId:", r.placeId, "):", innerErr?.message || innerErr);
        }
      }

      console.log(`✔ Saved ${saved} / ${results.length} Google Maps records`);
      return { saved };
    } catch (err: any) {
      // Bubble failure to BullMQ, so it can retry / mark failed
      console.error("❌ Google Maps processing failed:", err?.message || err);
      throw err;
    }
  },

  workerOptions
);

// Listeners
extractWorker.on("completed", (job) => {
  console.log(`🎉 Google Maps job completed: ${job.id}`);
});

extractWorker.on("failed", (job, err) => {
  console.error(`❌ Google Maps job FAILED (${job?.id}) —`, err);
});

// Graceful shutdown (close worker when process ends)
async function shutdown() {
  try {
    console.log("⏳ Shutting down extractWorker...");
    await extractWorker.close();
    console.log("✅ extractWorker closed");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error shutting down extractWorker:", err);
    process.exit(1);
  }
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
