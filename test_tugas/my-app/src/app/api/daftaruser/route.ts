import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const raw = await req.text();
    console.log("🧾 Raw body content:", raw);

    const { IDToken } = JSON.parse(raw);
    console.log("📦 IDToken received:", IDToken);

    if (!IDToken) {
      return NextResponse.json(
        { success: false, error: "Missing IDToken" },
        { status: 400 }
      );
    }
    console.log("🚀 Sending token to backend:", IDToken.slice(0, 20) + "...");
    const response = await fetch(
      "https://gethistorytrans-dot-belajar-dewe.appspot.com/gethistorytrans/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ IDToken }),
      }
    );

    if (!response.ok) {
      console.error("❌ Error from backend:", response.statusText);
      return NextResponse.json(
        { success: false, error: "Invalid token or backend error" },
        { status: 401 }
      );
    }

    const result = await response.json();
    console.log("✅ Backend verified:", result);

    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    console.error("❌ Server error:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
