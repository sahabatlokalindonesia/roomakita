import { NextResponse } from "next/server";
import { store } from "@/lib/data";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { salokaId } = body;

    const user = store.getUser(salokaId);
    if (!user) {
      return NextResponse.json(
        { error: "Saloka ID tidak ditemukan dalam SSO Core." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      user,
      token: `saloka_sso_${Date.now()}_${user.id}`,
      message: "SSO Saloka callback berhasil diautentikasi.",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
