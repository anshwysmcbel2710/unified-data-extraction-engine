// src/modules/extract/google-my-business/gmb.scraper.ts

import { Browser } from "playwright";
import { launchBrowser } from "../../../utils/playwright";
import { GMBExtractRequest, GMBRawResult } from "./gmb.types";
import fs from "fs";
import path from "path";

export async function scrapeGMB(
  params: GMBExtractRequest & { debug?: boolean }
): Promise<GMBRawResult[]> {

  const browser: Browser = await launchBrowser();
  const page = await browser.newPage();

  // ----------------------------
  // 1. Anti-Bot Hardening
  // ----------------------------
  await page.setExtraHTTPHeaders({
    "Accept-Language": "en-US,en;q=0.9",
  });

  await page.addInitScript(() => {
  Object.defineProperty(navigator, "webdriver", {
    get: () => false,
  });
});

  // Human-like mouse movements
  await page.mouse.move(100 + Math.random() * 50, 200 + Math.random() * 50);

  const query = `${params.keyword} ${params.city ?? ""} near me`;
  console.log("🔍 Searching Google for:", query);

  // ----------------------------
  // 2. Navigate With Safe Options
  // ----------------------------
  try {
    await page.goto(
      `https://www.google.com/search?q=${encodeURIComponent(query)}`,
      {
        waitUntil: "domcontentloaded",
        timeout: 45000,
      }
    );
  } catch (err) {
    console.error("❌ page.goto failed:", err);
  }

  // Detect CAPTCHA page
  const captchaDetected = await page.$("iframe[title='recaptcha']");
  const unusualTraffic = await page.$("text=/unusual traffic/i");

  if (captchaDetected || unusualTraffic) {
    console.warn("⚠️ CAPTCHA / Unusual Traffic Detected — Google blocked automation");

    saveDebug(page, "captcha_blocked");
    await browser.close();
    return [];
  }

  // ----------------------------
  // 3. Scroll to Load Local Pack
  // ----------------------------
  for (let i = 0; i < 5; i++) {
    await page.mouse.wheel(0, 1500);
    await page.waitForTimeout(800);
  }

  // ----------------------------
  // 4. Extract GMB Cards
  //    2024–2025 Valid Selectors
  // ----------------------------
  const results = (await page.evaluate(() => {
    const selectors = [
      ".VkpGBb",       // main Local Pack card
      ".Nv2PK",        // map result card
      ".lI9IFe",       // alternate layout
      ".rllt__details", // left side business results
      "div[jscontroller]" // fallback
    ];

    let cards: HTMLElement[] = [];

    for (const sel of selectors) {
      const found = Array.from(document.querySelectorAll(sel)) as HTMLElement[];
      if (found.length > 0) {
        cards = found;
        break;
      }
    }

    return cards
      .map((card) => {
        const name =
          card.querySelector("div[role='heading'], .BNeawe, .dbg0pd")
            ?.textContent?.trim() || "";

        if (!name) return null;

        const address =
          card.querySelector(".LrzXr, .rllt__details span")
            ?.textContent?.trim() || "";

        const phone =
          card.querySelector("a[href^='tel:'], [aria-label*='phone']")
            ?.textContent?.trim() || "";

        const website =
          card.querySelector("a[href^='http']")?.getAttribute("href") || "";

        const category =
          card.querySelector(".YhemCb")?.textContent?.trim() || "";

        const businessId = (name + "-" + address)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-");

        return {
          businessId,
          name,
          address,
          phone,
          website,
          verified: false,
          categories: category ? [category] : [],
          postsCount: 0,
        };
      })
      .filter(Boolean);
  })) as GMBRawResult[];

  console.log(`📌 Extracted Raw GMB Cards: ${results.length}`);

  // ----------------------------
  // 5. Debug Save When 0 Results
  // ----------------------------
  if (results.length === 0) {
    saveDebug(page, "no_results");
  }

  await browser.close();
  return results;
}

// ------------------------------------------------------
// SAVE DEBUG FILES (Screenshot + HTML)
// ------------------------------------------------------
function saveDebug(page: any, label: string) {
  const debugDir = path.resolve(process.cwd(), "tmp_debug");
  if (!fs.existsSync(debugDir)) fs.mkdirSync(debugDir);

  const ts = Date.now();
  const screenshotPath = path.join(debugDir, `gmb_${label}_${ts}.png`);
  const htmlPath = path.join(debugDir, `gmb_${label}_${ts}.html`);

  page.screenshot({ path: screenshotPath, fullPage: true });
  page.content().then((html: string) => {
    fs.writeFileSync(htmlPath, html, "utf8");
  });

  console.warn("⚠️ Debug saved:");
  console.warn("Screenshot:", screenshotPath);
  console.warn("HTML:", htmlPath);
}
