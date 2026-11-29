import { NextResponse } from "next/server";
import { store } from "@/lib/data";
import { computePPh21 } from "@/lib/ledger";

export async function GET() {
  return NextResponse.json({
    ledgers: store.ledgers,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, type, amountGross, description, referenceUnit, hasNpwp } = body;

    if (!userId || !type || !amountGross || !description) {
      return NextResponse.json(
        { error: "Field userId, type, amountGross, dan description wajib diisi." },
        { status: 400 }
      );
    }

    const { taxDeduction, amountNet } = computePPh21(amountGross, Boolean(hasNpwp));

    const entry = store.addLedgerEntry({
      userId,
      type,
      amountGross,
      taxDeduction: type === "CREDIT" ? taxDeduction : 0,
      amountNet: type === "CREDIT" ? amountNet : amountGross,
      description,
      referenceUnit: referenceUnit || "Unit Saloka",
      isVested: true,
    });

    return NextResponse.json({
      success: true,
      entry,
      message: "Mutasi buku besar berhasil dicatat secara append-only.",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
