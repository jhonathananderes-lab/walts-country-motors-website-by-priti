import { useParams } from "react-router-dom";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { Meta } from "@/components/seo/Meta";
import { services } from "@/data/services";
import { serviceMetadata } from "@/lib/seo";
import NotFoundPage from "@/pages/NotFoundPage";

export function ServicePage() {
  const { slug = "" } = useParams();
  const exists = services.some((service) => service.slug === slug);

  if (!exists) return <NotFoundPage />;

  return (
    <>
      <Meta meta={serviceMetadata(slug)} />
      <ServiceDetail slug={slug} />
    </>
  );
}
