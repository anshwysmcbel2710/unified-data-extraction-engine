// src/modules/extract/google-my-business/gmb.service.ts

import { gmbQueue } from "../../../queue/gmbQueue";
import { GMBExtractRequest, GMBExtractResponse } from "./gmb.types";

export async function startGMBExtraction(
  payload: GMBExtractRequest
): Promise<GMBExtractResponse> {
  const job = await gmbQueue.add("gmb-job", payload);

  // Convert job.id → string safely
  const jobId = job?.id !== undefined ? String(job.id) : "";

  return {
    success: true,
    message: "GMB extraction queued",
    jobId,
    data: payload,
  };
}
