"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  sources?: string[];
};

const WELCOME: ChatMessage = {
  role: "assistant",
  content: "Hi! I'm Syed's AI assistant. Ask me about his skills, projects, education or experience.",
};

const SUGGESTED_QUESTIONS = [
  "What is his latest project?",
  "Is he open to remote roles?",
  "How can I contact him?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onOpenChat() {
      setOpen(true);
    }
    window.addEventListener("open-chat", onOpenChat);
    return () => window.removeEventListener("open-chat", onOpenChat);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    inputRef.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open ]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading, open]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    const userMessage: ChatMessage = { role: "user", content: trimmed };
    const history = [...messages, userMessage];
    setMessages(history);
    setInput("");
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data: { answer?: string; sources?: string[] } = await res.json();
      const answer = typeof data.answer === "string" && data.answer.trim() ? data.answer : "Sorry, I couldn't generate a response. Please try again.";
      setMessages([...history, { role: "assistant", content: answer, sources: Array.isArray(data.sources) ? data.sources : undefined }]);
    } catch {
      setError("Sorry, the assistant is unavailable right now. Please try again in a moment, or use the contact form instead.");
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void send(input);
  }

  function clearChat() {
    setMessages([WELCOME]);
    setError(null);
    setInput("");
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Chat with my AI assistant"
        aria-expanded={open}
        aria-controls="chat-panel"
        className={`group fixed bottom-4 right-4 z-[60] inline-flex items-center gap-1.5 overflow-hidden sm:gap-3 rounded-full border border-white/80 bg-gradient-to-r from-teal-300 via-teal-400 to-emerald-400 py-1 pl-1 pr-3 sm:gap-3 sm:border-2 sm:py-2 sm:pl-2 sm:pr-5 text-left text-black transition duration-300 hover:scale-[1.04] hover:from-teal-200 hover:to-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 active:scale-95 sm:bottom-6 sm:right-6 ${open ? "" : "animate-chat-nudge"}`}
      >
        {/* Shine sweep that glides across the pill every few seconds */}
        {!open && (
          <span aria-hidden="true" className="animate-chat-shine pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        )}
        <span className="relative inline-flex h-7 w-7 shrink-0 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-black ring-2 ring-white/25">
          {open ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 text-teal-300 sm:h-5 sm:w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <>
              {/* Clean AI mark: main sparkle, small sparkle, chat tail dot */}
              <svg aria-hidden="true" viewBox="0 0 24 24" className="animate-chat-sparkle h-4 w-4 sm:h-6 sm:w-6">
                <path
                  fill="#5eead4"
                  d="M10.2 3.1c.25-1 .95-1 1.2 0l.55 2.2c.42 1.7 1.75 3.03 3.45 3.45l2.2.55c1 .25 1 .95 0 1.2l-2.2.55c-1.7.42-3.03 1.75-3.45 3.45l-.55 2.2c-.25 1-.95 1-1.2 0l-.55-2.2c-.42-1.7-1.75-3.03-3.45-3.45l-2.2-.55c-1-.25-1-.95 0-1.2l2.2-.55c1.7-.42 3.03-1.75 3.45-3.45l.55-2.2Z"
                />
                <path
                  fill="#ffffff"
                  d="M18.1 13.6c.14-.55.53-.55.67 0l.3 1.22c.24.94.97 1.67 1.91 1.91l1.22.3c.55.14.55.53 0 .67l-1.22.3c-.94.24-1.67.97-1.91 1.91l-.3 1.22c-.14.55-.53.55-.67 0l-.3-1.22c-.24-.94-.97-1.67-1.91-1.91l-1.22-.3c-.55-.14-.55-.53 0-.67l1.22-.3c.94-.24 1.67-.97 1.91-1.91l.3-1.22Z"
                />
                <circle cx="5.2" cy="18.6" r="1.35" fill="#2dd4bf" />
              </svg>
              <span aria-hidden="true" className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 animate-pulse sm:h-3 sm:w-3 rounded-full border-2 border-teal-400 bg-emerald-500" />
            </>
          )}
        </span>
        {open ? (
          <span className="text-sm font-bold sm:text-base">Close</span>
        ) : (
          <span className="relative leading-tight">
            <span className="block text-[12px] font-extrabold sm:text-[15px] tracking-tight">Curious? Ask my AI</span>
            <span className="block text-[9px] font-semibold sm:text-[11px] text-black/70">Projects, skills, hiring — ask anything</span>
          </span>
        )}
      </button>

      {open && (
        <section
          id="chat-panel"
          aria-label="Chat with Syed's AI assistant"
          className="fixed inset-x-3 bottom-20 sm:bottom-24 z-[60] flex max-h-[75vh] flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 sm:inset-x-auto sm:right-6 sm:w-[24rem]"
        >
          <header className="flex items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
            <div>
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Syed&apos;s AI Assistant</h2>
              <p className="text-xs text-zinc-300 dark:text-zinc-200">Ask about skills, projects, education, or experience</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={clearChat}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-teal-400 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                Clear chat
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-600 transition hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-teal-400 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((msg, i) => (
              <div key={i} className={msg.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    msg.role === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-md bg-emerald-600 px-3.5 py-2.5 text-sm leading-relaxed text-white"
                      : "max-w-[85%] rounded-2xl rounded-bl-md bg-zinc-100 px-3.5 py-2.5 text-sm leading-relaxed text-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  }
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  {msg.sources && msg.sources.length > 0 ? (
                    <ul className="mt-2 space-y-0.5 border-t border-zinc-200 pt-2 text-xs text-zinc-300 dark:border-zinc-700 dark:text-zinc-200">
                      {msg.sources.map((source) => (
                        <li key={source}>Source: {source}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start" role="status" aria-label="Assistant is typing">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-zinc-100 px-3.5 py-3 dark:bg-zinc-900">
                  <span className="typing-dot h-2 w-2 rounded-full bg-zinc-500" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-zinc-500" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-zinc-500" />
                </div>
              </div>
            )}

            {error && (
              <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
                {error}
              </p>
            )}
          </div>

          {messages.length <= 1 && (
            <div className="border-t border-zinc-200 px-4 py-3 dark:border-zinc-800">
              <p className="mb-2 text-xs font-medium text-zinc-300 dark:text-zinc-200">Suggested questions</p>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void send(q)}
                    className="rounded-full border border-zinc-300 px-3 py-1.5 text-left text-xs font-medium text-zinc-700 transition hover:border-teal-300 hover:text-teal-300 focus-visible:outline-2 focus-visible:outline-teal-400 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-teal-400 dark:hover:text-teal-300"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-zinc-200 px-3 py-3 dark:border-zinc-800">
            <label htmlFor="chat-input" className="sr-only">
              Message the AI assistant
            </label>
            <input
              ref={inputRef}
              id="chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Syed…"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-full border border-zinc-300 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-200 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/30 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex shrink-0 items-center rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Send
            </button>
          </form>
        </section>
      )}
    </>
  );
}
