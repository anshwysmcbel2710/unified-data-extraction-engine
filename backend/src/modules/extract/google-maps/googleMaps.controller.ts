// src/modules/extract/google-maps/googleMaps.controller.ts

import { Request, Response } from "express";
import { GoogleMapsExtractRequest } from "./googleMaps.types";
import { startGoogleMapsExtraction } from "./googleMaps.service";

export const googleMapsController = {
  extract: async (req: Request, res: Response) => {
    try {
      const payload = req.body as GoogleMapsExtractRequest;

      const jobResult = await startGoogleMapsExtraction(payload);

      res.status(200).json(jobResult);
    } catch (error: any) {
      console.error("Google Maps controller error:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
};
