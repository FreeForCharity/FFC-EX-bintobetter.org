import type { MetadataRoute } from "next";
import { site, BASE_PATH, THEME_COLOR, BACKGROUND_COLOR } from "@/content/site";

// Written once at build time into out/manifest.webmanifest.
export const dynamic = "force-static";

/**
 * Web app manifest.
 *
 * Gives the site a proper name, colours, and icons when it is added to a home
 * screen, and lets Android and Chrome tint their UI to the brand instead of
 * plain white. Lighthouse also flags a missing manifest.
 *
 * Colours are the brand tokens from app/globals.css: --canvas for the theme,
 * --paper for the splash background. Paths include BASE_PATH because a
 * manifest's URLs are not rewritten by Next the way links are.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name}: Turning Waste into Opportunity`,
    short_name: site.name,
    description:
      "Student-led reuse programs that keep tennis balls, electronics, and plastics out of landfills.",
    start_url: `${BASE_PATH}/`,
    scope: `${BASE_PATH}/`,
    display: "standalone",
    background_color: BACKGROUND_COLOR,
    theme_color: THEME_COLOR,
    icons: [
      { src: `${BASE_PATH}/icon-192.png`, sizes: "192x192", type: "image/png" },
      { src: `${BASE_PATH}/icon.png`, sizes: "256x256", type: "image/png" },
      { src: `${BASE_PATH}/apple-icon.png`, sizes: "180x180", type: "image/png" },
    ],
  };
}
