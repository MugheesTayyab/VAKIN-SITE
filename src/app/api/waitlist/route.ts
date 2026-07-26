import { NextResponse } from "next/server";
import { z } from "zod";
import { appendFile, mkdir } from "fs/promises";
import path from "path";

const schema = z.object({
  email: z.string().email("That email doesn't look right."),
  company: z.string().max(0).optional().or(z.literal("")), // honeypot: must be empty
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    // Honeypot filled or invalid email — same generic answer either way.
    const emailIssue = parsed.error.issues.find((i) => i.path[0] === "email");
    return NextResponse.json(
      { error: emailIssue?.message ?? "Bad request." },
      { status: 400 },
    );
  }

  const entry = { email: parsed.data.email, at: new Date().toISOString() };

  // TODO(founder): send this to your email tool (Resend/Mailchimp/etc.).
  // Local dev fallback: append to .data/waitlist.json (gitignored).
  // On serverless hosts the filesystem is ephemeral — this is a stub, not storage.
  try {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(
      path.join(dir, "waitlist.jsonl"),
      JSON.stringify(entry) + "\n",
    );
  } catch {
    console.log("[waitlist]", entry);
  }

  return NextResponse.json({ ok: true });
}
