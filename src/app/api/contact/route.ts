import { NextResponse } from "next/server";
import { z } from "zod";
import { appendFile, mkdir } from "fs/promises";
import path from "path";

const schema = z.object({
  name: z.string().min(2, "Tell us your name."),
  email: z.string().email("That email doesn't look right."),
  company: z.string().optional(),
  budget: z.enum(["<500", "500-1500", "1500-5000", "5000+", "unsure"]),
  message: z.string().min(10, "Give us at least a sentence to work with."),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot: must stay empty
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
    const first = parsed.error.issues[0];
    return NextResponse.json(
      { error: first?.message ?? "Bad request." },
      { status: 400 },
    );
  }

  const { website: _hp, ...lead } = parsed.data;
  const entry = { ...lead, at: new Date().toISOString() };

  // TODO(founder): email this lead to yourself (Resend + CONTACT_TO_EMAIL).
  // Local dev fallback: append to .data/leads.jsonl (gitignored).
  // On serverless hosts the filesystem is ephemeral — this is a stub, not storage.
  try {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(
      path.join(dir, "leads.jsonl"),
      JSON.stringify(entry) + "\n",
    );
  } catch {
    console.log("[contact]", entry);
  }

  return NextResponse.json({ ok: true });
}
