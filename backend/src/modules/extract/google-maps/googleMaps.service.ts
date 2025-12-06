// src/modules/extract/google-maps/googleMaps.service.ts

import { extractQueue } from "../../../queue/extractQueue";
import { GoogleMapsExtractRequest, GoogleMapsExtractResponse } from "./googleMaps.types";

export async function startGoogleMapsExtraction(
  payload: GoogleMapsExtractRequest
): Promise<GoogleMapsExtractResponse> {
  const job = await extractQueue.add("google-maps-job", payload);

  // job.id may be string | number | undefined — convert to string and fallback
  const jobId = job?.id !== undefined ? String(job.id) : "";

  return {
    success: true,
    message: "Google Maps extraction queued",
    jobId,
    data: payload,
  };
}
