import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Items from "../../../Utils/Items";
import { getRouteMetadata } from "../../../Utils/pageMetadata.mjs";

const setMeta = (attribute, key, content) => {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
};

export default function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = getRouteMetadata(pathname, Items);
    document.title = metadata.title;
    setMeta("name", "description", metadata.description);
    setMeta(
      "name",
      "robots",
      metadata.noIndex ? "noindex, follow" : "index, follow",
    );
    for (const prefix of ["og", "twitter"]) {
      const attribute = prefix === "og" ? "property" : "name";
      for (const key of ["title", "description", "image"]) {
        setMeta(attribute, `${prefix}:${key}`, metadata[key]);
      }
      setMeta(attribute, `${prefix}:image:alt`, metadata.imageAlt);
    }
    setMeta("property", "og:url", metadata.url);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "Zackary Brown");
    setMeta("property", "og:image:width", "1200");
    setMeta("property", "og:image:height", "630");
    setMeta("name", "twitter:card", "summary_large_image");
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = metadata.url;
  }, [pathname]);

  return null;
}
