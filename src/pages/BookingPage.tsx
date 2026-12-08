import { ContactSection } from "@/components/sections/ContactSection";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Request an Estimate",
  description:
    "Request a free bodywork estimate or ask about auto repair in Colchester, CT. Call Walt's Country Motors at (860) 537-1178.",
  path: "/booking",
});

export default function BookingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Request an Estimate", path: "/booking" },
        ])}
      />
      <PageHero
        eyebrow="Estimates · Colchester, CT"
        label="Request an estimate."
        lines={["Request an", <span key="e" className="serif-accent text-accent">estimate.</span>]}
        intro="Tell us about the damage or the repair you need. Free bodywork estimates are available."
        image="/images/walts/collision-damage.jpg"
        alt="Vehicle with collision damage before repair"
      />
      <ContactSection index="01" />
    </>
  );
}
