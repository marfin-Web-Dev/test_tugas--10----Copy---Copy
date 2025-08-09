import { NextResponse } from "next/server";

export async function GET() {
  const url =
    "https://getkategoriide-dot-belajar-dewe.appspot.com/getKategoriIde/";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      console.error("API Error:", response.status, await response.text());
      return NextResponse.json({ success: false }, { status: response.status });
    }
    const data = await response.json();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Failed to fetch categories:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
