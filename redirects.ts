/**
 * Old WordPress URL → new route redirects (PLAYBOOK §9, MASTER-PLAN D17,
 * CHANGES-BATCH-3 §10.3). Taken from the indexed URLs in the old site's
 * sitemaps. `/`, `/contact`, `/equipment-planning`, `/asset-disposition` and
 * `/shop` keep their paths; Next's trailing-slash redirect covers `/contact/`.
 * www → apex is handled by the Vercel domain settings, not here.
 */
export type LegacyRedirect = { source: string; destination: string; permanent: true };

const to = (source: string, destination: string): LegacyRedirect => ({
  source,
  destination,
  permanent: true,
});

export const legacyRedirects: LegacyRedirect[] = [
  to("/services", "/service"),
  to("/services/:path*", "/service"),
  to("/shop/:path+", "/shop"),
  to("/product/:path*", "/shop"),
  to("/product-category/:path*", "/shop"),
  to("/cart", "/shop"),
  to("/checkout", "/shop"),
  to("/my-account", "/contact"),
  to("/my-account/:path*", "/contact"),
  to("/category/:path*", "/"),
  to("/hello-world", "/"),
  to("/wp-admin/:path*", "/"),
  to("/wp-login.php", "/"),
  to("/feed", "/"),
];
