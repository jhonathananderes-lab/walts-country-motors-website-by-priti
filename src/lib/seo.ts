import { business, serviceAreas } from "@/data/business";
import { serviceDetails, services } from "@/data/services";

const canonical = (path: string) => `${business.siteUrl}${path === "/" ? "" : path.replace(/^\//, "")}`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: business.address.street,
  addressLocality: business.address.city,
  addressRegion: business.address.region,
  postalCode: business.address.postalCode,
  addressCountry: business.address.country,
};

const openingHours = business.hours
  .filter((hour) => hour.opens && hour.closes)
  .map((hour) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: hour.days,
    opens: hour.opens,
    closes: hour.closes,
  }));

const serviceCatalog = {
  "@type": "OfferCatalog",
  name: "Automotive services",
  itemListElement: services.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.name,
      description: service.summary,
      url: canonical(`/services/${service.slug}`),
    },
  })),
};

const businessDetails = {
  name: business.name,
  url: business.siteUrl,
  image: canonical("/images/og.jpg"),
  telephone: business.phone.e164,
  email: business.email.display,
  foundingDate: String(business.founded),
  description: business.shortDescription,
  address: postalAddress,
  areaServed: serviceAreas.map((name) => ({ "@type": "City", name })),
  openingHoursSpecification: openingHours,
  sameAs: business.social.map((social) => social.href),
};

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${business.siteUrl}/#website`,
        url: business.siteUrl,
        name: business.name,
        publisher: { "@id": `${business.siteUrl}/#business` },
        inLanguage: "en-US",
      },
      {
        "@type": "AutoRepair",
        ...businessDetails,
        "@id": `${business.siteUrl}/#auto-repair`,
        hasOfferCatalog: serviceCatalog,
      },
      {
        "@type": "AutoDealer",
        ...businessDetails,
        "@id": `${business.siteUrl}/#auto-dealer`,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${business.siteUrl}/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: business.siteUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${business.siteUrl}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "What services does Walt's Country Motors offer?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Walt's Country Motors offers general auto repair, engine repair and rebuilding, engine performance upgrades, collision repair and paint matching, suspension and steering repair, brake repair, cooling system repair, oil changes and preventative maintenance, exhaust repair, vehicle diagnostics, insurance collision claims assistance, used car buying and selling, and free bodywork estimates.",
            },
          },
          {
            "@type": "Question",
            name: "Where is Walt's Country Motors located?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Walt's Country Motors is located at 429 New London Rd, Colchester, CT 06415, United States.",
            },
          },
          {
            "@type": "Question",
            name: "Which areas does Walt's Country Motors serve?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Walt's Country Motors serves ${serviceAreas.join(", ")}.`,
            },
          },
          {
            "@type": "Question",
            name: "Does Walt's Country Motors work on domestic and foreign vehicles?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Walt's Country Motors provides automotive services for domestic and foreign vehicles.",
            },
          },
          {
            "@type": "Question",
            name: "Does Walt's Country Motors offer free bodywork estimates?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Free written bodywork estimates are available for collision damage, dents, panel replacement, paint matching and structural repairs. Call (860) 537-1178 to request one.",
            },
          },
        ],
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonical(item.path),
    })),
  };
}

export type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Home page keeps the full document title without appending the business name. */
  absoluteTitle?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  image = "/images/og.jpg",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): PageMeta {
  return { title, description, path, image };
}

export function serviceMetadata(slug: string): PageMeta {
  const service = services.find((item) => item.slug === slug);
  const detail = serviceDetails[slug];
  if (!service || !detail) {
    return pageMetadata({
      title: "Services",
      description: business.shortDescription,
      path: "/services",
    });
  }
  return pageMetadata({
    title: service.name,
    description: `${detail.intro} Call ${business.phone.display} for ${service.name.toLowerCase()} in Colchester, CT.`,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export const homeMetadata: PageMeta = {
  title: "Auto Repair & Used Cars in Colchester, CT | Walt's Country Motors",
  description:
    "Walt's Country Motors offers auto repair, engine rebuilding, collision repair, vehicle maintenance and used car sales in Colchester, CT. Call (860) 537-1178.",
  path: "/",
  image: "/images/og.jpg",
  absoluteTitle: true,
};

export { canonical };
