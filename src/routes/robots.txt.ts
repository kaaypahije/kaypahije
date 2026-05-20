import { createFileRoute } from "@tanstack/react-router";
import { getSiteOrigin } from "@/lib/site-url";

export const Route = createFileRoute("/robots.txt")({
  component: undefined,
  server: {
    handlers: {
      GET: async () => {
        const origin = getSiteOrigin();
        const content = [
          "User-agent: *",
          "Allow: /",
          "Disallow: /admin",
          "Disallow: /admin/",
          `Sitemap: ${origin}/sitemap.xml`,
          "",
        ].join("\n");

        return new Response(content, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=0, s-maxage=3600, must-revalidate",
          },
        });
      },
    },
  },
});

