import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const cursor = searchParams.get("cursor");
  const filter = searchParams.get("filter");

  const limit = searchParams.get("limit");
  const baseUrl =
    "https://getdaftaride-dot-belajar-dewe.appspot.com/getdaftaride/";
  const apiUrl = new URL(baseUrl);

  if (cursor) {
    apiUrl.searchParams.set("cursor", cursor);
  }
  if (filter) {
    apiUrl.searchParams.set("kategoriIde", filter);
  }
  if (limit) apiUrl.searchParams.set("offset", limit);

  try {
    const response = await fetch(apiUrl.toString());
    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("API Proxy Error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
