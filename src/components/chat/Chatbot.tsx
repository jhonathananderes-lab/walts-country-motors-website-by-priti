import { Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { business } from "@/data/business";

type Message = { role: "user" | "assistant"; content: string };

const WELCOME: Message = {
  role: "assistant",
  content:
    "Hi! 👋 Welcome to Walt's Country Motors.\n\nI can help you find information about our auto repair, engine rebuilding, collision repair and used car services in Colchester, CT.\n\nHow can I help you today?",
};

const QUICK_ACTIONS = ["Explore Services", "Engine Rebuilding", "Collision Repair", "Get an Estimate", "Contact Us"];

const QUICK_QUESTIONS: Record<string, string> = {
  "Explore Services": "What services do you offer?",
  "Engine Rebuilding": "Do you rebuild engines?",
  "Collision Repair": "Do you offer collision repair and paint matching?",
  "Get an Estimate": "Can you help me get a free bodywork estimate?",
  "Contact Us": "What is your contact information?",
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const nextMessages: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    const assistantIndex = nextMessages.length;
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    try {
      // Configure the streaming assistant backend with VITE_CHAT_ENDPOINT.
      const endpoint = import.meta.env.VITE_CHAT_ENDPOINT || "/api/chat";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      if (!res.ok || !res.body) {
        const err = await res.text().catch(() => "Request failed");
        setMessages((prev) => {
          const copy = [...prev];
          copy[assistantIndex] = { role: "assistant", content: err || "Sorry, something went wrong." };
          return copy;
        });
        setLoading(false);
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const copy = [...prev];
          copy[assistantIndex] = { role: "assistant", content: (copy[assistantIndex]?.content || "") + chunk };
          return copy;
        });
      }
    } catch {
      setMessages((prev) => {
        const copy = [...prev];
        copy[assistantIndex] = {
          role: "assistant",
          content: `Network error. Please try again or call ${business.phone.display}.`,
        };
        return copy;
      });
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    send(input);
  }

  return (
    <>
      {open ? (
        <div
          role="dialog"
          data-chat-root
          aria-label="Walt's Country Motors AI Assistant"
          className="fixed right-4 bottom-24 z-[60] flex h-[70vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#181818] shadow-2xl backdrop-blur-xl sm:right-6 sm:bottom-6"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0A0A0A] px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-white">Walt&apos;s AI Assistant</p>
              <p className="text-xs text-white/60">Ask about repairs, estimates & used cars</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="text-white/70 hover:text-white">
              <X className="size-5" />
            </button>
          </div>
          <div className="border-b border-white/10 bg-[#0A0A0A]/60 px-4 py-2 text-xs text-white/60">
            You are chatting with an AI assistant, not a human employee.
          </div>
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${
                    m.role === "user" ? "bg-[#D4AF37] text-[#0A0A0A]" : "bg-white/10 text-white"
                  }`}
                >
                  {m.content || (loading && i === messages.length - 1 ? "…" : "")}
                </div>
              </div>
            ))}
            {loading ? <div className="text-xs text-white/50">Typing…</div> : null}
            {messages.length === 1 ? (
              <div className="flex flex-wrap gap-2 pt-2">
                {QUICK_ACTIONS.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => send(QUICK_QUESTIONS[a])}
                    className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/80 hover:border-[#D4AF37] hover:text-[#F2D675]"
                  >
                    {a}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-white/10 px-3 py-3">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message…"
              className="flex-1 rounded-full bg-white/10 px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
              aria-label="Chat message"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex size-9 items-center justify-center rounded-full bg-[#D4AF37] text-[#0A0A0A] disabled:opacity-40"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      ) : null}
      <button
        type="button"
        data-chat-root
        onClick={() => setOpen(true)}
        aria-label="Open chat"
        className="fixed right-6 bottom-6 z-[60] flex items-center gap-2 rounded-full bg-[#D4AF37] px-4 py-3 text-sm font-medium text-[#0A0A0A] shadow-lg hover:bg-[#F2D675]"
      >
        <span className="hidden sm:inline">Need help? Chat with us</span>
        <span className="sm:hidden">Chat</span>
      </button>
    </>
  );
}
