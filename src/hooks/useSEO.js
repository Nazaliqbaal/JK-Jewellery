import { useEffect } from "react";

const BASE_TITLE = "JK Jewellery Dubai | Precious Stones, Gold Bullion & Bespoke Luxury";
const BASE_URL = "https://jkdxb.com";

export default function useSEO({ title, description, path = "" }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | JK Jewellery Dubai` : BASE_TITLE;
    const canonicalUrl = `${BASE_URL}${path}`;

    document.title = fullTitle;

    setMeta("name", "description", description);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);

    let canonical = document.querySelector("link[rel='canonical']");
    if (canonical) canonical.setAttribute("href", canonicalUrl);

    return () => {
      document.title = BASE_TITLE;
    };
  }, [title, description, path]);
}

function setMeta(attr, name, content) {
  if (!content) return;
  const el = document.querySelector(`meta[${attr}="${name}"]`);
  if (el) el.setAttribute("content", content);
}
