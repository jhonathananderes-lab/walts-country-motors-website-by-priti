import { Button } from "@/components/ui/Button";
import { business } from "@/data/business";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-end pt-32 pb-24">
      <div className="shell">
        <p className="eyebrow mb-8">Error 404</p>
        <h1 className="display-xl">
          Wrong <span className="serif-accent text-accent">turn.</span>
        </h1>
        <p className="lede mt-8 max-w-md">The page you’re looking for doesn’t exist. Let’s get you back on the road.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/" variant="solid">
            Back to home
          </Button>
          <Button href={business.phone.href} icon="phone">
            {business.phone.display}
          </Button>
        </div>
      </div>
    </section>
  );
}
