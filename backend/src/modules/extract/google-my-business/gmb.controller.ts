import { Request, Response } from "express";
import { startGMBExtraction } from "./gmb.service";
import { GMBExtractRequest } from "./gmb.types";

export const gmbController = {
  extract: async (req: Request, res: Response) => {
    try {
      const payload = req.body as GMBExtractRequest;

      const job = await startGMBExtraction(payload);

      res.status(200).json(job);
    } catch (err: any) {
      console.error("GMB extract error:", err);
      res.status(500).json({ success: false, error: err.message });
    }
  }
};
