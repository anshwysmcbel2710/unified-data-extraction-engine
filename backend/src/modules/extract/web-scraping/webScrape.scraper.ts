// src/modules/extract/web-scraping/webScrape.scraper.ts

import { launchBrowser } from "../../../utils/playwright";
import { safeEval } from "../../../utils/helpers";
import {
  WebScrapeRequest,
  WebScrapeRawResult
} from "./webScrape.types";

export async function scrapeWebPage(
  params: WebScrapeRequest
): Promise<WebScrapeRawResult> {

  if (!params.url || params.url.trim().length === 0) {
    throw new Error("Missing URL in WebScrapeRequest");
  }

  const browser = await launchBrowser();
  const page = await browser.newPage();

  // General timeout config
  page.setDefaultNavigationTimeout(45000);
  page.setDefaultTimeout(30000);

  try {
    // --- Attempt 1: networkidle ---
    try {
      await page.goto(params.url, {
        waitUntil: "networkidle",
        timeout: 45000,
      });
    } catch (err) {
      console.warn("⚠️ networkidle failed – retrying with domcontentloaded");

      // --- Attempt 2: domcontentloaded ---
      await page.goto(params.url, {
        waitUntil: "domcontentloaded",
        timeout: 45000,
      });
    }

    // Extract raw HTML
    const html: string = await page.content();
    const extractedData: Record<string, any> = {};

    // Extract using selectors
    if (Array.isArray(params.selectors) && params.selectors.length > 0) {
      for (const selector of params.selectors) {
        try {
          extractedData[selector] = await safeEval(page, selector);
        } catch (err) {
          extractedData[selector] = null; // avoid breaking job
        }
      }
    }

    return {
      url: params.url,
      html,
      extractedData
    };

  } finally {
    try { await page.close(); } catch {}
    try { await browser.close(); } catch {}
  }
}
