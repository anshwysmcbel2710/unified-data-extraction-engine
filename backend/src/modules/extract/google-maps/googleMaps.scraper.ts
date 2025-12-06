// src/modules/extract/google-maps/googleMaps.scraper.ts

import axios from "axios";
import { GoogleMapsRawPlace, GoogleMapsExtractRequest } from "./googleMaps.types";

export async function scrapeGoogleMaps(params: GoogleMapsExtractRequest): Promise<GoogleMapsRawPlace[]> {
  const { keyword, location, maxResults } = params;

  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) throw new Error("Missing GOOGLE_MAPS_API_KEY in .env");

  let finalResults: any[] = [];
  let nextPageToken: string | null = null;

  let url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(
    keyword + " in " + location
  )}&key=${apiKey}`;

  while (true) {
    const { data } = await axios.get(url);

    if (data.results) finalResults.push(...data.results);

    if (finalResults.length >= maxResults) break;

    if (data.next_page_token) {
      nextPageToken = data.next_page_token;
      await new Promise((r) => setTimeout(r, 2000));

      url = `https://maps.googleapis.com/maps/api/place/textsearch/json?pagetoken=${nextPageToken}&key=${apiKey}`;
    } else break;
  }

  finalResults = finalResults.slice(0, maxResults);

  const detailedResults: GoogleMapsRawPlace[] = [];

  for (const place of finalResults) {
    const details = await fetchPlaceDetails(place.place_id, apiKey);

    if (!details) continue;

    detailedResults.push({
      placeId: place.place_id,
      name: details.name,
      address: details.formatted_address,
      phone: details.formatted_phone_number,
      website: details.website,
      rating: details.rating,
      totalReviews: details.user_ratings_total,
      location: details.geometry?.location,
      categories: details.types,
      openingHours: details.opening_hours?.weekday_text,
      googleUrl: details.url,
    });
  }

  return detailedResults;
}

async function fetchPlaceDetails(placeId: string, apiKey: string) {
  const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,formatted_address,formatted_phone_number,international_phone_number,website,url,opening_hours,geometry,types,rating,user_ratings_total&key=${apiKey}`;

  const response = await axios.get(detailsUrl);
  return response.data.result || null;
}
