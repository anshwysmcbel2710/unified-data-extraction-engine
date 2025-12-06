// src/queue/gmbWorker.ts
import dotenv from "dotenv";
dotenv.config();

import { Worker, WorkerOptions } from "bullmq";
import { scrapeGMB } from "../modules/extract/google-my-business/gmb.scraper";
import { GMBPlace } from "../database/models/GMBPlace";
import { connectMongoDB } from "../database/mongo";

// Redis config (shared across all scrapers)
const redisConnection = {
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: Number(process.env.REDIS_PORT) || 6379,
  password: process.env.REDIS_PASSWORD || undefined,
};

// -----------------------------
//  SAFE DIRECT-RUN MONGODB CONNECT
// -----------------------------
//
// If the worker file is executed directly from command line:
//   npx ts-node src/queue/gmbWorker.ts
// Then we MUST connect MongoDB here.
//
// But if the worker is imported by server.ts,
// server.ts already connects DB → no duplicate connection.
//
if (require.main === module) {
  (async () => {
    try {
      await connectMongoDB();
      console.log("✅ GMB Worker: MongoDB connection established (direct run).");
    } catch (err) {
      console.error("❌ GMB Worker: Failed to connect MongoDB:", err);
      process.exit(1);
    }
  })();
}

// Worker options
const workerOptions: WorkerOptions = {
  connection: redisConnection,
  // You can increase concurrency later if needed
  // concurrency: 3
};

// ---------------------------------------------------
//  GMB WORKER — MAIN LOGIC
// ---------------------------------------------------
export const gmbWorker = new Worker(
  "gmb-queue",

  async (job) => {
    console.log("🏢 Processing GMB Job:", job.data);

    try {
      const results = await scrapeGMB(job.data);

      let saved = 0;

      for (const r of results) {
        try {
          await GMBPlace.updateOne(
            { businessId: r.businessId },
            {
              ...r,
              source: "gmb",
              jobId: String(job.id),
              scrapedAt: new Date(),
            },
            { upsert: true }
          );
          saved++;
        } catch (err: any) {
          console.error(
            `❌ Failed saving GMB record for businessId (${r.businessId}) →`,
            err?.message || err
          );
        }
      }

      console.log(`✔ Saved ${saved} / ${results.length} GMB records`);

      return { saved };
    } catch (err: any) {
      console.error("❌ Error inside GMB worker:", err?.message || err);
      throw err; // important so BullMQ marks job as failed
    }
  },

  workerOptions
);

// ---------------------------------------------------
//  EVENT LOGS
// ---------------------------------------------------
gmbWorker.on("completed", (job) => {
  console.log(`🎉 GMB job completed: ${job.id}`);
});

gmbWorker.on("failed", (job, err) => {
  console.error(`❌ GMB job FAILED (${job?.id}) —`, err);
});

// ---------------------------------------------------
//  GRACEFUL SHUTDOWN
// ---------------------------------------------------
async function shutdown() {
  try {
    console.log("⏳ Shutting down gmbWorker...");
    await gmbWorker.close();
    console.log("✅ gmbWorker closed");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error shutting down gmbWorker:", err);
    process.exit(1);
  }
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
