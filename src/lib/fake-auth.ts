/**
 * FAKE AUTH (demo only): accepts any credentials, stores just a name
 * and email in localStorage, never touches a server, never stores a
 * password. Replace with a real provider (Clerk, Auth.js, Supabase)
 * before launch; the UI reads only this module, so the swap is local.
 */

export type FakeUser = { name: string; email: string };

const KEY = "vakin-user";

export function getFakeUser(): FakeUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as FakeUser) : null;
  } catch {
    return null;
  }
}

export function setFakeUser(user: FakeUser) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(user));
  } catch {
    // private mode etc.: session simply won't persist
  }
}

export function clearFakeUser() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {}
}
