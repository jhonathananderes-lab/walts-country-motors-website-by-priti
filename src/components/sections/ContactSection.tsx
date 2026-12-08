import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business } from "@/data/business";

type Props = { index?: string; as?: "h1" | "h2" };

export function ContactSection({ index = "10", as = "h2" }: Props) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-y relative bg-ink">
      <div className="shell">
        <SectionHeading
          index={index}
          as={as}
          eyebrow="Contact & estimates"
          id="contact-heading"
          label="Tell us what your vehicle needs."
          className="max-w-6xl"
          lines={["Tell us what", "your vehicle", <span key="h" className="serif-accent text-accent">needs.</span>]}
        />

        <div className="mt-20 grid gap-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="lede max-w-md" data-reveal="fade">
              Call for free bodywork estimates or describe the repair, maintenance or used vehicle question you have.
              We&apos;ll get back to you during business hours.
            </p>

            <dl className="mt-14 border-t border-line" data-stagger>
              <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-6">
                <dt className="eyebrow pt-1">Call</dt>
                <dd>
                  <a href={business.phone.href} className="link-line text-2xl font-light tracking-tight">
                    {business.phone.display}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-6">
                <dt className="eyebrow pt-1">Email</dt>
                <dd>
                  <a href={business.email.href} className="link-line break-all">
                    {business.email.display}
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-6">
                <dt className="eyebrow pt-1">Visit</dt>
                <dd>
                  <address className="not-italic">
                    {business.address.street}
                    <br />
                    {business.address.city}, {business.address.region} {business.address.postalCode}
                  </address>
                  <a
                    href={business.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-line mt-3 inline-flex items-center gap-2 text-sm text-mute hover:text-bone"
                  >
                    Get directions <ArrowUpRight aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                  </a>
                </dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-6">
                <dt className="eyebrow pt-1">Hours</dt>
                <dd>
                  <ul className="space-y-1.5">
                    {business.hours.map((h) => (
                      <li key={h.label} className="flex justify-between gap-6 text-sm">
                        <span className="text-mute">{h.label}</span>
                        <span>{h.value}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 lg:col-start-7" data-reveal="fade">
            <div className="relative border border-line bg-ink-2 p-6 sm:p-10 lg:p-12">
              <p className="eyebrow mb-3">Free bodywork estimates</p>
              <h3 className="mb-10 text-2xl font-light tracking-tight uppercase sm:text-3xl">Send us a message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
