// Pass only published, public, canonical routes that return HTTP 200.
// The input is an array of root-relative paths, not a Search Console export.
export function buildSitemap(paths) {
  if (!Array.isArray(paths) || !paths.includes("/")) {
    throw new Error("Pass the current public routes, including /");
  }
  const urls = new Set();
  for (const path of paths) {
    if (typeof path !== "string" ||
        !/^\/(?:[a-z0-9_-]+(?:\/[a-z0-9_-]+)*)?$/.test(path) ||
        /^\/(?:_next|api|wp-admin|wp-json|cgi-bin)(?:\/|$)/.test(path)) {
      throw new Error("Check canonical route: " + path);
    }
    urls.add("https://www.zenontec.com" + path);
  }
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...[...urls].sort().map(url => "  <url><loc>" + url + "</loc></url>"),
    "</urlset>", ""
  ].join("\n");
}
