import { createFileRoute } from "@tanstack/react-router";
import { fetchPublicSiteContent } from "@/lib/content.server";
import { buildTourPagePath, getSiteOrigin } from "@/lib/site-url";

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildUrlNode(url: string) {
  return `<url><loc>${escapeXml(url)}</loc></url>`;
}

export const Route = createFileRoute("/sitemap.xml")({
  component: undefined,
  server: {
    handlers: {
      GET: async () => {
        const origin = getSiteOrigin();
        const content = await fetchPublicSiteContent();

        const staticPaths = [
          "/",
          "/about",
          "/tours",
          "/upcoming",
          "/gallery",
          "/stories",
          "/shop",
          "/contact",
          "/blog",
          "/general-faqs",
          "/privacy-policy",
          "/terms-and-conditions",
        ];

        const staticUrls = staticPaths.map((path) =>
          buildUrlNode(`${origin}${path}`),
        );
        const tourUrls = content.tours.map((tour) =>
          buildUrlNode(`${origin}${buildTourPagePath(tour.slug)}`),
        );
        const blogUrls = content.blogPosts.map((post) =>
          buildUrlNode(`${origin}/blog/${post.slug}`),
        );

        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...staticUrls,
          ...tourUrls,
          ...blogUrls,
          "</urlset>",
        ].join("");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
          },
        });
      },
    },
  },
});

