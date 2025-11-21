import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabaseServer";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(4),
});

export async function POST(request: Request) {
  const payload = await request.json();
  const parse = schema.safeParse(payload);

  if (!parse.success) {
    return NextResponse.json(
      { error: "Invalid payload", details: parse.error.flatten() },
      { status: 400 }
    );
  }

  const supabase = await createSupabaseServerClient();
  if (supabase) {
    const { error } = await supabase.from("contact_messages").insert({
      name: parse.data.name,
      email: parse.data.email,
      message: parse.data.message,
    });

    if (error) {
      return NextResponse.json(
        { error: "Failed to save message", details: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  }

  console.info("[contact-message]", parse.data);
  return NextResponse.json({ ok: true });
}
