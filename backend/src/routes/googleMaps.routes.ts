import { Router } from "express";
import { googleMapsController } from "../modules/extract/google-maps/googleMaps.controller";

const router = Router();

// POST /extract/google-maps
router.post("/google-maps", googleMapsController.extract);

export default router;
