import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";
import { pad } from "@/lib/utils";

export function TestimonialsSection() {
  return (
    <section aria-labelledby="testimonials-heading" className="section-y border-t border-line-soft bg-ink-2">
      <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              index="09"
              eyebrow="Customer experiences"
              id="testimonials-heading"
              label="Trusted by drivers in Colchester."
              size="md"
              lines={["Trusted by", "drivers in", <span key="t" className="serif-accent text-accent">Colchester.</span>]}
            />
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-mute" data-reveal="fade">
              Reviews published on the official Walt&apos;s Country Motors website. Names and wording are preserved as
              written.
            </p>
          </div>
        </div>

        <ol className="lg:col-span-7">
          {testimonials.map((t, i) => (
            <li key={t.author} className="border-t border-line py-12 first:border-t-0 first:pt-0 lg:py-16">
              <figure data-reveal="fade">
                <div className="mb-8 flex items-center gap-4">
                  <span className="eyebrow text-accent">{pad(i + 1)}</span>
                  <span aria-hidden="true" className="h-px w-10 bg-line" />
                </div>
                <p className="font-serif text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.1] tracking-[-0.01em] text-bone">
                  “{t.highlight}”
                </p>
                <blockquote className="mt-8 max-w-2xl text-[0.95rem] leading-relaxed text-mute">
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <span className="text-sm font-medium tracking-[0.12em] text-bone uppercase">{t.author}</span>
                  {t.date ? <span className="eyebrow">{t.date}</span> : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
