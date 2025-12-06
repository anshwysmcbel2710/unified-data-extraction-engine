import { Router } from "express";
import { gmbController } from "../modules/extract/google-my-business/gmb.controller";

const router = Router();

// POST /extract/gmb
router.post("/gmb", gmbController.extract);

export default router;
