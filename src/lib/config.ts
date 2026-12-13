// Shows tours in the search and menu.
export const TOURS_READY = true;

// Public address of the site, used by the sitemap and robots file. Vercel sets the variable itself.
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
