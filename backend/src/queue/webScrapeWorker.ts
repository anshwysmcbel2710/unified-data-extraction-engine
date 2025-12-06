// src/queue/webScrapeWorker.ts

import dotenv from "dotenv";
dotenv.config();

import { Worker, WorkerOptions } from "bullmq";
import { scrapeWebPage } from "../modules/extract/web-scraping/webScrape.scraper";
import { WebScrapeResult } from "../database/models/WebScrapeResult";
import { connectMongoDB } from "../database/mongo";
import type { WebScrapeRawResult } from "../modules/extract/web-scraping/webScrape.types";

// -----------------------------
// Shared Redis connection
// -----------------------------
const redisConnection = {
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: Number(process.env.REDIS_PORT) || 6379,
  password: process.env.REDIS_PASSWORD || undefined,
};

// -----------------------------
// If executed directly via:
//   npx ts-node src/queue/webScrapeWorker.ts
// then manually connect MongoDB.
// If imported into server.ts, MongoDB is already connected globally.
// -----------------------------
if (require.main === module) {
  (async () => {
    try {
      await connectMongoDB();
      console.log("✅ WebScrape Worker: MongoDB connected (direct run).");
    } catch (err) {
      console.error("❌ WebScrape Worker: MongoDB connection failed:", err);
      process.exit(1);
    }
  })();
}

// -----------------------------
// Worker Configuration
// -----------------------------
const workerOptions: WorkerOptions = {
  connection: redisConnection,
  // concurrency: 2, // optional
};

// -----------------------------
// Main Worker
// -----------------------------
export const webScrapeWorker = new Worker(
  "web-scrape-queue",

  async (job) => {
    console.log("🌐 Processing Web Scrape Job:", job.data);

    try {
      // ============================================
      // 1. Run scraper
      // ============================================
      const result: WebScrapeRawResult = await scrapeWebPage(job.data);

      if (!result || typeof result !== "object") {
        throw new Error("Invalid scrape result from scraper");
      }

      // Validate required model field (url)
      if (!result.url || typeof result.url !== "string") {
        throw new Error("Scraper did not return a valid 'url' field");
      }

      // ============================================
      // 2. Save into MongoDB
      // ============================================
      await WebScrapeResult.create({
        url: result.url,
        htmlSnapshot: result.html,
        extractedData: result.extractedData || {},
        source: "web-scrape",
        jobId: String(job.id),
        scrapedAt: new Date(),
      });

      console.log("✔ Webpage scraped and saved successfully");

      return { saved: 1 };
    } catch (err: any) {
      console.error("❌ webScrapeWorker Error:", err?.message || err);
      throw err;
    }
  },

  workerOptions
);

// -----------------------------
// Worker events
// -----------------------------
webScrapeWorker.on("completed", (job) => {
  console.log(`🎉 Web Scrape job completed: ${job.id}`);
});

webScrapeWorker.on("failed", (job, err) => {
  console.error(`❌ Web Scrape job FAILED (${job?.id}) —`, err);
});

// -----------------------------
// Graceful shutdown
// -----------------------------
async function shutdown() {
  try {
    console.log("⏳ Shutting down webScrapeWorker...");
    await webScrapeWorker.close();
    console.log("✅ webScrapeWorker closed");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error during shutdown:", err);
    process.exit(1);
  }
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
