import express from "express";
import extractRoutes from "./routes/extract.routes";

export const app = express();

app.use(express.json());

// Health check endpoint
app.get("/", (req, res) => {
  res.send("Backend server running successfully");
});

// Unified extractor entry
// Google Maps     → POST /extract/google-maps
// GMB             → POST /extract/gmb
// Web Scraping    → POST /extract/web-scrape
app.use("/extract", extractRoutes);
