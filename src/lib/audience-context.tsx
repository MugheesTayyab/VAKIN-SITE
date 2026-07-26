"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Audience = "brand" | "member";

type AudienceContextValue = {
  audience: Audience;
  setAudience: (a: Audience) => void;
};

const AudienceContext = createContext<AudienceContextValue | null>(null);

const STORAGE_KEY = "vakin-audience";

/**
 * Shared brands/members toggle state for the homepage
 * (hero + how-it-works stay in sync). Persists to localStorage;
 * `initial` comes from the ?side= query param server-side.
 * Pass restore={false} on pages that must stay on a fixed track
 * (e.g. /for-business) so a stored preference can't flip them.
 */
export function AudienceProvider({
  children,
  initial = "brand",
  restore = true,
}: {
  children: ReactNode;
  initial?: Audience;
  restore?: boolean;
}) {
  const [audience, setAudienceState] = useState<Audience>(initial);

  useEffect(() => {
    // Only restore a stored preference when the URL didn't specify one
    // and the page allows it.
    if (restore && initial === "brand") {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "member") setAudienceState("member");
    }
  }, [initial, restore]);

  const setAudience = (a: Audience) => {
    setAudienceState(a);
    try {
      window.localStorage.setItem(STORAGE_KEY, a);
    } catch {
      // private mode etc. — non-fatal
    }
  };

  return (
    <AudienceContext.Provider value={{ audience, setAudience }}>
      {children}
    </AudienceContext.Provider>
  );
}

export function useAudience() {
  const ctx = useContext(AudienceContext);
  if (!ctx) {
    throw new Error("useAudience must be used inside <AudienceProvider>");
  }
  return ctx;
}
