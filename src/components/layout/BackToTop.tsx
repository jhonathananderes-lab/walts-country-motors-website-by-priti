import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const onClick = () => {
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };
  return (
    <button type="button" onClick={onClick} className="group flex items-center gap-3 eyebrow text-bone">
      <span>Back to top</span>
      <span className="flex size-10 items-center justify-center border border-line transition-colors group-hover:border-bone">
        <ArrowUp aria-hidden="true" className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5" strokeWidth={1.5} />
      </span>
    </button>
  );
}
