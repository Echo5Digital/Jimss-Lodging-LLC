import { Gilda_Display, Barlow_Condensed } from "next/font/google";

// Scoped to the homepage hero + overlay nav only — the rest of the site
// keeps its existing (unloaded/system-fallback) font references.
export const gildaDisplay = Gilda_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gilda-display",
});

export const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-barlow-condensed",
});
