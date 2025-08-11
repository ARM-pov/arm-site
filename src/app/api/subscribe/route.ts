import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const key = process.env.SUPABASE_ANON_KEY!;  

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email required." }, { status: 400 });
    }

    const supabase = createClient(url, key, { auth: { persistSession: false } });

    const { error } = await supabase
      .from("subscribers")
      .insert({ email }, { onConflict: "email", ignoreDuplicates: true }); 

    if (error) {
      return NextResponse.json({ error: error.message || "Could not save email." }, { status: 500 });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Unexpected error." }, { status: 500 });
  }
}
