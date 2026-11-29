import { NextResponse } from "next/server";
import { calculateCommissionSplit } from "@/lib/commission";
import { store } from "@/lib/data";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { propertyPrice, uplines } = body;

    if (!propertyPrice || typeof propertyPrice !== "number") {
      return NextResponse.json(
        { error: "propertyPrice harus berupa angka positif." },
        { status: 400 }
      );
    }

    const uplineMembers = uplines || [
      store.getUser("usr-sayyid"),
      store.getUser("usr-budi"),
      store.getUser("usr-dina"),
    ];

    const result = calculateCommissionSplit(propertyPrice, uplineMembers);
    return NextResponse.json(result);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
