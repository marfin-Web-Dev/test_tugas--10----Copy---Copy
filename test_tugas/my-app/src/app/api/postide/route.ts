import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();

  const res = await fetch(
    "https://postide-dot-belajar-dewe.appspot.com/postide/",
    {
      method: "POST",
      body: formData,
    }
  );

  const result = await res.json();

  return NextResponse.json(result);
}
