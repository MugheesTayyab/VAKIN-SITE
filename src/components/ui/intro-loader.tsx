"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const LETTERS = ["V", "A", "K", "I", "N"];
const SEEN_KEY = "vakin-intro-seen";

/**
 * Brand intro: the VAKIN wordmark rises in letter by letter, the yellow
 * period pops, then the ink curtain lifts to reveal the site.
 * Plays once per browser session; skipped entirely for repeat views in
 * the same session and for prefers-reduced-motion users.
 */
export function IntroLoader() {
  const [show, setShow] = useState(true);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}

    if (reduce || seen) {
      setShow(false);
      return;
    }

    try {
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    setPlay(true);
    const t = window.setTimeout(() => setShow(false), 1650);
    return () => window.clearTimeout(t);
  }, []);

  // Hold the page still while the curtain is up.
  useEffect(() => {
    if (!show) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          {play && (
            <div className="flex items-baseline overflow-hidden px-6">
              {LETTERS.map((letter, i) => (
                <motion.span
                  key={letter + i}
                  className="font-display text-[clamp(3.5rem,14vw,8rem)] font-bold leading-none tracking-tight text-white"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    delay: 0.12 + i * 0.07,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {letter}
                </motion.span>
              ))}
              <motion.span
                className="ml-[0.1em] inline-block size-[0.14em] rounded-[0.03em] bg-yellow text-[clamp(3.5rem,14vw,8rem)]"
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.4, 1] }}
                transition={{
                  delay: 0.62,
                  duration: 0.45,
                  times: [0, 0.6, 1],
                  ease: "easeOut",
                }}
              />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
