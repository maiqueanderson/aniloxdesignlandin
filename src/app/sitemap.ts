import type { MetadataRoute } from "next";

const SITE = "https://www.aniloxdesign.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/agencia-de-marketing-digital-lauro-de-freitas`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/gestao-de-redes-sociais-lauro-de-freitas`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/marketing-digital-salvador`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
}
