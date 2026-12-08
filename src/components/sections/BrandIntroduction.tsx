import { ImageReveal } from "@/components/ui/ImageReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business } from "@/data/business";

export function BrandIntroduction() {
  return (
    <section aria-labelledby="about-heading" className="section-y relative overflow-hidden bg-ink">
      <div aria-hidden="true" className="pointer-events-none absolute top-[6%] -right-[4vw] select-none" data-parallax="0.25">
        <span className="block text-[34vw] leading-none font-extralight tracking-[-0.08em] text-bone/[0.035] lg:text-[26vw]">
          {business.founded}
        </span>
      </div>

      <div className="shell relative grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-10">
          <SectionHeading
            index="02"
            eyebrow="Our story"
            id="about-heading"
            label="Colchester's trusted automotive specialists."
            lines={["Colchester's", "trusted", <span key="n" className="serif-accent text-accent">automotive specialists.</span>]}
          />
          <div className="mt-12 max-w-md space-y-6" data-stagger>
            <p className="lede">
              Walt&apos;s Country Motors has served drivers since {business.founded}, providing dependable repair and collision work
              for domestic and foreign vehicles.
            </p>
            <p className="text-[0.95rem] leading-relaxed text-mute">
              From routine maintenance to engine rebuilding and insurance collision claims, our team explains the work before it
              begins and stands behind the repair.
            </p>
          </div>

          <dl className="mt-16 max-w-md border-t border-line" data-stagger>
            <div className="py-6">
              <dt className="eyebrow">Established</dt>
              <dd className="mt-3 text-4xl font-extralight tracking-tight">{business.founded}</dd>
            </div>
          </dl>
        </div>

        <div className="relative lg:col-span-7">
          <ImageReveal
            src="/images/walts/mechanic-suv.jpg"
            alt="Technician inspecting a white SUV with the hood open in a repair bay"
            className="aspect-[4/5] w-full sm:aspect-[4/3] lg:aspect-[5/6]"
            sizes="(min-width: 1024px) 55vw, 100vw"
            parallax={0.12}
          />
          <div className="relative -mt-24 ml-auto w-[58%] border-[10px] border-ink sm:-mt-32 sm:w-[46%] lg:absolute lg:-bottom-16 lg:-left-20 lg:mt-0 lg:ml-0 lg:w-[42%]">
            <ImageReveal
              src="/images/walts/garage-red-car.jpg"
              alt="Red sports car on a lift in a repair garage"
              className="aspect-[4/3] w-full"
              sizes="(min-width: 1024px) 24vw, 50vw"
            />
          </div>
          <p className="eyebrow mt-6 text-right lg:mt-8" data-reveal="fade">
            From the Walt&apos;s Country Motors shop
          </p>
        </div>
      </div>
    </section>
  );
}
