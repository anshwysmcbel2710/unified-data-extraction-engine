import { Router } from "express";
import { webScrapeController } from "../modules/extract/web-scraping/webScrape.controller";

const router = Router();

// POST /extract/web-scrape
router.post("/web-scrape", webScrapeController.extract);

export default router;
