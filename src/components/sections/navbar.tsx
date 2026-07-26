"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { clearFakeUser, getFakeUser, type FakeUser } from "@/lib/fake-auth";
import { cn } from "@/lib/utils";

const links = [
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/lab", label: "Lab" },
  { href: "/discover", label: "Discover" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<FakeUser | null>(null);
  const pathname = usePathname();

  // Fake-auth session state; re-read on every route change so the
  // navbar reflects login/logout immediately after redirects.
  useEffect(() => setUser(getFakeUser()), [pathname]);
  const reduce = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const lastY = useRef(0);

  // Blur/border once scrolled; slide the bar away on scroll-down and
  // bring it back the moment the user scrolls up (loved pattern —
  // reclaims screen space without ever hiding the way back).
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 160 && y > lastY.current);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the overlay on route change; lock body scroll while open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Modal semantics while the overlay is open: the hidden page behind it
  // must not be reachable by keyboard/AT (WCAG 2.4.11), and Escape closes.
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll("main, footer");
    behind.forEach((el) => el.setAttribute("inert", ""));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      behind.forEach((el) => el.removeAttribute("inert"));
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-stone-200 bg-white/85 shadow-rest backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
        hidden && !open && "-translate-y-full",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-6 md:h-[72px] md:px-8"
      >
        <Logo />

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                className={cn(
                  "relative text-sm font-medium transition-colors duration-200",
                  pathname.startsWith(link.href)
                    ? "text-ink"
                    : "text-stone-600 hover:text-ink",
                )}
              >
                {link.label}
                {pathname.startsWith(link.href) && (
                  <span
                    aria-hidden
                    className="absolute -bottom-1.5 left-1/2 size-[5px] -translate-x-1/2 rounded-[1.5px] bg-yellow"
                  />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <button
              title="Log out"
              aria-label={`Logged in as ${user.name}. Log out`}
              onClick={() => {
                clearFakeUser();
                setUser(null);
              }}
              className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-ink text-sm font-bold text-white transition-transform duration-200 hover:scale-105"
            >
              {user.name.charAt(0).toUpperCase()}
            </button>
          ) : (
            <Link
              href="/login"
              className="text-sm font-medium text-stone-600 transition-colors duration-200 hover:text-ink"
            >
              Log in
            </Link>
          )}
          <Button href="/contact" size="sm">
            Book a call
          </Button>
        </div>

        {/* Mobile trigger */}
        <button
          ref={triggerRef}
          className="flex size-11 cursor-pointer items-center justify-center rounded-[12px] lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            className="on-dark fixed inset-0 top-16 z-40 flex flex-col bg-ink px-6 pb-8 pt-10 lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {links.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={reduce ? {} : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={link.href}
                    className="text-display-md flex items-center gap-3 py-3 text-white"
                  >
                    <span aria-hidden className="size-2 rounded-[2px] bg-yellow" />
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto space-y-3">
              {user ? (
                <button
                  onClick={() => {
                    clearFakeUser();
                    setUser(null);
                    setOpen(false);
                  }}
                  className="w-full cursor-pointer py-2 text-center text-sm text-stone-400 transition-colors hover:text-white"
                >
                  Log out ({user.name})
                </button>
              ) : (
                <Link
                  href="/login"
                  className="block w-full py-2 text-center text-sm text-stone-400 transition-colors hover:text-white"
                >
                  Log in
                </Link>
              )}
              <Button href="/contact" size="lg" className="w-full">
                Book a free strategy call
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
