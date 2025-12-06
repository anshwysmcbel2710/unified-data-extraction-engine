// src/queue/webScrapeQueue.ts

import { Queue } from "bullmq";

export const webScrapeQueue = new Queue("web-scrape-queue", {
  connection: {
    host: process.env.REDIS_HOST || "localhost",
    port: Number(process.env.REDIS_PORT) || 6379
  }
});
