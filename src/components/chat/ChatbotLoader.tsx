import { lazy, Suspense } from "react";

const Chatbot = lazy(() =>
  import("@/components/chat/Chatbot").then((module) => ({ default: module.Chatbot })),
);

export function ChatbotLoader() {
  return (
    <Suspense fallback={null}>
      <Chatbot />
    </Suspense>
  );
}
