import { getProjects } from "@/lib/api";
import { buildSitemap } from "@/lib/sitemap.mjs";

export const dynamic = "force-dynamic";

const PAGES = ["/", "/services", "/about", "/work", "/contact", "/privacy-policy", "/terms-and-conditions", "/refund-policy"];

export async function GET() {
  const projects = await getProjects();
  // getProjects returns [] on a CMS failure: ask crawlers to retry rather than
  // publish a sitemap with every project missing.
  if (projects.length === 0) {
    return new Response("Sitemap temporarily unavailable", {
      status: 503,
      headers: { "Retry-After": "300" },
    });
  }

  // buildSitemap throws on unusual paths; one odd slug must not take it down.
  const slugs = projects.map((p) => p.slug).filter((slug) => {
    const ok = /^[a-z0-9_-]+$/.test(slug);
    if (!ok) console.error("Left out of sitemap, unsupported slug:", slug);
    return ok;
  });

  return new Response(
    buildSitemap([...PAGES, ...slugs.map((slug) => `/project/${slug}`)]),
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
