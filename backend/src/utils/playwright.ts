// src/utils/playwright.ts
import { chromium, Browser, LaunchOptions } from "playwright";
import { getRandomProxy } from "./proxyManager";

const USER_AGENTS = [
  // a few common desktop user agents — rotate per browser
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 13_4) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.4 Safari/605.1.15",
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36"
];

function pickUserAgent(): string {
  return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
}

// Returns a launched Browser instance. Do NOT automatically create a context here;
// create a newContext in the scraper so you can pass user-agent / headers per-job.
export async function launchBrowser(): Promise<Browser> {
  const useProxy = process.env.USE_PROXY === "true";
  const headlessEnv = process.env.PLAYWRIGHT_HEADLESS ?? "false"; // default false (less detectable)
  const headless = headlessEnv === "true";

  const launchOptions: LaunchOptions = {
    headless,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      // some sites detect common headless flags; keep args minimal but necessary
    ]
  };

  if (useProxy) {
    const proxy = getRandomProxy();
    if (proxy) {
      // proxy format expected: http://user:pass@host:port or http://host:port
      launchOptions.proxy = { server: proxy };
    }
  }

  const browser = await chromium.launch(launchOptions);
  return browser;
}

// helper to create a context with sane defaults (call from scraper)
export function makeContextOptions() {
  const userAgent = pickUserAgent();
  return {
    userAgent,
    viewport: { width: 1366, height: 768 },
    locale: process.env.LOCALE || "en-US",
    // set other context options if required (bypassCSP: true?) — avoid exposing webdriver
  };
}
