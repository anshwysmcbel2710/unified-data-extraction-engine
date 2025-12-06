// src/queue/extractQueue.ts

import { Queue } from "bullmq";

export const extractQueue = new Queue("google-maps-queue", {
  connection: {
    host: process.env.REDIS_HOST || "localhost",
    port: Number(process.env.REDIS_PORT) || 6379
  }
});
