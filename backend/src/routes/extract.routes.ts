import { Router } from "express";

import googleMapsRoutes from "./googleMaps.routes";
import gmbRoutes from "./gmb.routes";
import webScrapeRoutes from "./webScrape.routes";

const router = Router();

// Unified extractor routing
router.use("/", googleMapsRoutes);
router.use("/", gmbRoutes);
router.use("/", webScrapeRoutes);

export default router;
