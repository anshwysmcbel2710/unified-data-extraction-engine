// src/queue/gmbQueue.ts

import { Queue } from "bullmq";

export const gmbQueue = new Queue("gmb-queue", {
  connection: {
    host: process.env.REDIS_HOST || "localhost",
    port: Number(process.env.REDIS_PORT) || 6379
  }
});
