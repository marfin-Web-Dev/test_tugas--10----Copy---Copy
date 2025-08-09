// app/api/detailide/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { success: false, message: "IDIde tidak diberikan" },
      { status: 400 }
    );
  }

  const url = `https://getdetailide-dot-belajar-dewe.appspot.com/getdetailide/?IDIde=${id}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    return NextResponse.json(data);
  } catch (err) {
    console.error("Gagal fetch dari API eksternal:", err);
    return NextResponse.json(
      { success: false, message: "Gagal ambil data dari server eksternal" },
      { status: 500 }
    );
  }
}
