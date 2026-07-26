"use client";

import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ArrowUp, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import {
  bearGreeting,
  bearSuggestions,
  getBearReply,
  type BearReply,
} from "@/components/bear/bear-brain";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Geometric brand bear: ink head, paper snout, yellow period nose. */
function BearFace({
  smiling,
  className,
}: {
  smiling: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      {/* ears */}
      <circle cx="16" cy="14" r="9" fill="#0A0A0A" />
      <circle cx="16" cy="14" r="4" fill="#FFD100" />
      <circle cx="48" cy="14" r="9" fill="#0A0A0A" />
      <circle cx="48" cy="14" r="4" fill="#FFD100" />
      {/* head */}
      <rect x="8" y="10" width="48" height="44" rx="16" fill="#0A0A0A" />
      {/* eyes (gentle blink) */}
      <motion.g
        style={{ originX: "50%", originY: "47%" }}
        animate={reduce ? {} : { scaleY: [1, 1, 0.1, 1] }}
        transition={{ repeat: Infinity, repeatDelay: 3.6, duration: 0.22 }}
      >
        <circle cx="24" cy="30" r="3.2" fill="#FFFFFF" />
        <circle cx="40" cy="30" r="3.2" fill="#FFFFFF" />
      </motion.g>
      {/* snout with the yellow period nose */}
      <rect x="23" y="36" width="18" height="13" rx="6.5" fill="#FFFFFF" />
      <rect x="29.4" y="38.6" width="5.2" height="5.2" rx="1.6" fill="#FFD100" />
      {/* mouth: neutral line or a proper smile */}
      {smiling ? (
        <path
          d="M27.5 45 Q32 49.5 36.5 45"
          stroke="#0A0A0A"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
      ) : (
        <path
          d="M29 46 L35 46"
          stroke="#0A0A0A"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
      )}
    </svg>
  );
}

type Message = { role: "bear" | "user"; text: string; link?: BearReply["link"] };

export function MarketerBear() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const peekRef = useRef<HTMLButtonElement>(null);

  // Greet on first open; focus the input; Escape closes.
  useEffect(() => {
    if (!open) return;
    if (messages.length === 0) {
      setMessages([{ role: "bear", ...bearGreeting }]);
    }
    const t = window.setTimeout(() => inputRef.current?.focus(), 350);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        peekRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Keep the newest message in view.
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages, typing]);

  function send(text: string) {
    const clean = text.trim();
    if (!clean || typing) return;
    setMessages((m) => [...m, { role: "user", text: clean }]);
    setInput("");
    setTyping(true);
    window.setTimeout(() => {
      const reply = getBearReply(clean);
      setMessages((m) => [...m, { role: "bear", ...reply }]);
      setTyping(false);
    }, reduce ? 60 : 700);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  const showSuggestions = messages.filter((m) => m.role === "user").length === 0;

  return (
    <>
      {/* Peeking bear: half hidden off the right edge, bobbing gently */}
      <AnimatePresence>
        {!open && (
          <motion.button
            ref={peekRef}
            aria-label="Chat with the Marketer, VAKIN's assistant"
            onClick={() => setOpen(true)}
            className="fixed -right-8 bottom-24 z-[70] cursor-pointer outline-offset-4 md:-right-7"
            initial={{ x: 40, opacity: 0 }}
            animate={
              reduce
                ? { x: 0, opacity: 1 }
                : { x: 0, opacity: 1, y: [0, -5, 0] }
            }
            exit={{ x: 60, opacity: 0, transition: { duration: 0.2 } }}
            transition={{
              x: { duration: 0.5, ease: EASE },
              opacity: { duration: 0.4 },
              y: { repeat: Infinity, duration: 3.2, ease: "easeInOut" },
            }}
            whileHover={reduce ? {} : { x: -14, rotate: -6 }}
          >
            <BearFace smiling={false} className="size-[76px] -rotate-12" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Chat with the Marketer"
            className="fixed bottom-4 right-4 z-[80] flex h-[540px] max-h-[78vh] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[20px] border border-stone-200 bg-paper shadow-lift"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-stone-200 bg-paper-warm px-4 py-3">
              <motion.div
                initial={reduce ? {} : { scale: 0.6, rotate: -14 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 14 }}
              >
                <BearFace smiling className="size-10" />
              </motion.div>
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-bold leading-tight">
                  The Marketer
                </p>
                <p className="label-mono text-[9px] text-stone-500">
                  VAKIN ASSISTANT · ALWAYS AWAKE
                </p>
              </div>
              <button
                aria-label="Close chat"
                onClick={() => setOpen(false)}
                className="flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 hover:bg-stone-100"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            >
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={reduce ? {} : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className={cn(
                    "flex",
                    m.role === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-[14px] px-3.5 py-2.5 text-sm leading-relaxed",
                      m.role === "user"
                        ? "bg-ink text-white"
                        : "border border-stone-200 bg-paper-warm text-stone-700",
                    )}
                  >
                    {m.text}
                    {m.link && (
                      <Link
                        href={m.link.href}
                        onClick={() => setOpen(false)}
                        className="mt-2 inline-flex items-center gap-1 rounded-full bg-yellow px-3 py-1 text-xs font-medium text-ink transition-transform duration-200 hover:scale-[1.03]"
                      >
                        {m.link.label}
                        <ArrowUp className="size-3 rotate-45" aria-hidden />
                      </Link>
                    )}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-[14px] border border-stone-200 bg-paper-warm px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="size-1.5 rounded-full bg-stone-400"
                        animate={reduce ? {} : { y: [0, -4, 0] }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.9,
                          delay: i * 0.15,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Suggestions */}
            {showSuggestions && !typing && (
              <div className="flex flex-wrap gap-2 px-4 pb-2">
                {bearSuggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="cursor-pointer rounded-full border border-stone-200 px-3 py-1.5 text-xs text-stone-600 transition-colors duration-200 hover:border-ink hover:text-ink"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 border-t border-stone-200 p-3"
            >
              <label htmlFor="bear-input" className="sr-only">
                Ask the Marketer
              </label>
              <input
                id="bear-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything about VAKIN"
                className="min-h-[42px] flex-1 rounded-[12px] border border-stone-200 bg-paper px-3.5 text-sm outline-none transition-colors duration-200 placeholder:text-stone-400 focus:border-ink"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex size-[42px] shrink-0 cursor-pointer items-center justify-center rounded-[12px] bg-yellow text-ink transition-all duration-200 hover:bg-yellow-deep active:scale-95"
              >
                <ArrowUp className="size-4" strokeWidth={2.5} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
