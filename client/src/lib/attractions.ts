import entries from "../data/attractions.json";

export type Language = "id" | "en";
export type Attraction = (typeof entries)[number];

export const attractions: Attraction[] = entries;
export const nearbyPath = "sekitar/";
export const attractionPath = (place: Attraction) => place.slug + "/";
export const localizedPath = (lang: Language, path: string) => (lang === "en" ? "/en/" : "/") + path;

export function mapUrl(place: Attraction) {
  const query = encodeURIComponent(`${place.mapName}, ${place.mapLocation ?? place.address}, Indonesia`);
  const placeId = place.mapPlaceId ? `&query_place_id=${encodeURIComponent(place.mapPlaceId)}` : "";
  return `https://www.google.com/maps/search/?api=1&query=${query}${placeId}`;
}

export function attractionTitle(place: Attraction, lang: Language) {
  return `${place.name} | ${lang === "id" ? "Lokasi & Panduan Kunjungan" : "Location & Visitor Guide"}`;
}

export const regionNames = {
  id: ["Koridor candi & Berbah", "Kota Yogyakarta & sekitarnya", "Lereng Merapi", "Perbukitan Bantul & Gunungkidul"],
  en: ["Temple corridor & Berbah", "Yogyakarta city & surroundings", "Merapi foothills", "Bantul & Gunungkidul hills"],
};
