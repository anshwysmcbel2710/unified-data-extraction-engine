import { Request, Response } from "express";
import { startWebScraping } from "./webScrape.service";
import { WebScrapeRequest } from "./webScrape.types";

export const webScrapeController = {
  extract: async (req: Request, res: Response) => {
    try {
      const payload = req.body as WebScrapeRequest;

      const job = await startWebScraping(payload);

      res.status(200).json(job);
    } catch (err: any) {
      console.error("WebScraping controller error:", err);
      res.status(500).json({ success: false, error: err.message });
    }
  }
};
