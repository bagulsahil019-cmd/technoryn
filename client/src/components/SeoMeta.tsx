import { useEffect } from "react";

export interface SeoMetaProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: "website" | "product" | "article";
  ogImage?: string;
  schemaJson?: Record<string, any>;
  noIndex?: boolean;
}

export function SeoMeta({
  title,
  description,
  canonicalPath = "",
  ogType = "website",
  ogImage = "https://technoryn.com/images/laptops/macbook-pro-14-m4.jpg",
  schemaJson,
  noIndex = false,
}: SeoMetaProps) {
  useEffect(() => {
    // 1. Title
    const fullTitle = title.includes("Technoryn")
      ? title
      : `${title} — Technoryn`;
    document.title = fullTitle;

    // 2. Helper to set or create meta tags
    const setMetaTag = (attribute: string, attrValue: string, content: string) => {
      let element = document.querySelector(`meta[${attribute}="${attrValue}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    // Description & indexing policy
    setMetaTag("name", "description", description);
    setMetaTag("name", "robots", noIndex ? "noindex, follow" : "index, follow");

    // Resolve absolute OG image URL
    const resolvedOgImage = ogImage.startsWith("http")
      ? ogImage
      : `https://technoryn.com${ogImage.startsWith("/") ? "" : "/"}${ogImage}`;

    // Open Graph
    const canonicalUrl = `https://technoryn.com${canonicalPath}`;
    setMetaTag("property", "og:title", fullTitle);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:type", ogType);
    setMetaTag("property", "og:image", resolvedOgImage);
    setMetaTag("property", "og:site_name", "Technoryn");

    // Twitter Card
    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", fullTitle);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("name", "twitter:image", resolvedOgImage);

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // Schema.org JSON-LD
    let scriptTag = document.querySelector("#schema-ld-json") as HTMLScriptElement | null;
    if (schemaJson) {
      if (!scriptTag) {
        scriptTag = document.createElement("script");
        scriptTag.id = "schema-ld-json";
        scriptTag.type = "application/ld+json";
        document.head.appendChild(scriptTag);
      }
      scriptTag.text = JSON.stringify(schemaJson);
    } else if (scriptTag) {
      scriptTag.remove();
    }
  }, [title, description, canonicalPath, ogType, ogImage, schemaJson, noIndex]);

  return null;
}
