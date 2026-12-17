import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://ldgni.io" }, { url: "https://ldgni.io/projects" }];
}
