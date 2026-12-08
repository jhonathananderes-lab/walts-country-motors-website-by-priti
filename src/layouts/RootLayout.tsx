import type { ReactNode } from "react";
import { Outlet } from "react-router-dom";
import { ChatbotLoader } from "@/components/chat/ChatbotLoader";
import { Footer } from "@/components/layout/Footer";
import { MotionController } from "@/components/layout/MotionController";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessJsonLd } from "@/lib/seo";

export function RootLayout({ children }: { children?: ReactNode }) {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <a
        href="#main"
        className="fixed top-3 left-3 z-[100] -translate-y-24 bg-bone px-4 py-3 text-xs font-semibold tracking-[0.2em] text-ink uppercase transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        {children ?? <Outlet />}
      </main>
      <Footer />
      <MotionController />
      <ChatbotLoader />
    </>
  );
}
