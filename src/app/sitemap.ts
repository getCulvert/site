import type { MetadataRoute } from "next";
import { docs } from "@/lib/docs";
import { guides } from "@/lib/site";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://getculvert.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/pricing",
    "/docs",
    ...docs.map((d) => `/docs/${d.slug}`),
    ...guides.map((g) => g.href),
    "/vs/ngrok",
    "/changelog",
    "/terms",
    "/privacy",
    "/acceptable-use",
    "/abuse",
  ];
  return paths.map((p) => ({ url: `${base}${p}` }));
}
