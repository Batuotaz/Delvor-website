import type { MetadataRoute } from "next";
const routes = ["/", "/contact", "/privacy-policy", "/terms", "/cookie-policy"];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map((route) => ({ url: "https://delvor.lt" + route, lastModified: new Date("2026-12-02"), changeFrequency: route === "/" ? "weekly" : "monthly", priority: route === "/" ? 1 : .7 })); }
