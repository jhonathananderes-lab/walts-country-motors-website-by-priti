import { useEffect } from "react";
import { business } from "@/data/business";
import { canonical, type PageMeta } from "@/lib/seo";

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Client-side equivalent of the per-page Next.js metadata export. Runs after
 * render so every route updates its title, description, canonical and social
 * tags without a server.
 */
export function Meta({ meta }: { meta: PageMeta }) {
  useEffect(() => {
    const fullTitle = meta.absoluteTitle ? meta.title : `${meta.title} | ${business.name}`;
    const description = meta.description;
    const url = canonical(meta.path);
    const image = `${business.siteUrl.replace(/\/$/, "")}${meta.image ?? "/images/og.jpg"}`;

    document.title = fullTitle;
    upsertMeta("name", "description", description);
    upsertLink("canonical", url);

    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", business.name);
    upsertMeta("property", "og:locale", "en_US");
    upsertMeta("property", "og:title", fullTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", image);
    upsertMeta("property", "og:image:width", "1200");
    upsertMeta("property", "og:image:height", "630");
    upsertMeta("property", "og:image:alt", fullTitle);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", fullTitle);
    upsertMeta("name", "twitter:description", description);
  }, [meta]);

  return null;
}
