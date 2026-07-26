import { Button } from "@/components/ui/button";

/**
 * 404 on a paper page with an ink card — the fixed navbar sits on white,
 * so the wordmark/menu stay legible (a full-ink page put the un-scrolled
 * transparent navbar's ink logo on ink).
 */
export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-paper px-6 pb-16 pt-28 md:pt-32">
      <div className="on-dark flex w-full max-w-3xl flex-col items-center rounded-[24px] bg-ink px-6 py-16 text-center md:py-20">
        <p
          className="font-display text-[120px] font-bold leading-none text-yellow md:text-[180px]"
          aria-hidden
        >
          404
        </p>
        <h1 className="text-display-md mt-6 text-white">
          This page ghosted us.
        </h1>
        <p className="mt-3 max-w-[40ch] text-stone-400">
          Whatever was here either moved or never existed. Either way, the
          homepage never ghosts.
        </p>
        <Button href="/" size="lg" className="mt-10">
          Back to the noise
        </Button>
      </div>
    </div>
  );
}
