import type { MetadataRoute } from "next";

// Injected by project-writer.ts from the planned page list — deterministic,
// not AI-authored, so it always matches the routes that actually exist.
const SITE_URL = "https://jimsslodging.com";
const ROUTES: string[] = ["/","/rooms-and-rates","/luxury-room","/deluxe-room","/basic-single-room","/basic-double-room","/amenities","/gallery","/policies","/reviews","/contact-and-location","/book-now","/unadilla-ga","/nearby-cities","/i-75-road-trip-guide"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route === "/" ? "" : route}`,
    lastModified: new Date(),
  }));
}
