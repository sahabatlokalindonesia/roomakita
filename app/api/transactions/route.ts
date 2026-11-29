import { NextResponse } from "next/server";
import { store, DemoTransaction } from "@/lib/data";

export async function GET() {
  return NextResponse.json({
    transactions: store.transactions.map((t) => store.getTransaction(t.id)),
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { propertyId, buyerName, nik, bank } = body;

    const property = store.getProperty(propertyId);
    if (!property) {
      return NextResponse.json({ error: "Properti tidak ditemukan" }, { status: 404 });
    }

    const transactionId = `trx-${Date.now().toString().slice(-5)}`;
    const holdExpiresAt = new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString(); // 6 months hold

    const newTrx: DemoTransaction = {
      id: transactionId,
      propertyId,
      buyerId: "usr-rudi",
      currentStage: "BOOKING_FEE",
      bookingFeePaid: true,
      holdExpiresAt,
      escrowAmount: 300000,
      createdAt: new Date().toISOString(),
    };

    store.transactions.unshift(newTrx);

    // Write to ledger
    store.addLedgerEntry({
      userId: "usr-sayyid",
      type: "DEBIT",
      amountGross: 300000,
      taxDeduction: 0,
      amountNet: 300000,
      description: `Booking Fee Properti (${property.title})`,
      referenceUnit: property.title,
      isVested: true,
    });

    return NextResponse.json({
      success: true,
      transactionId,
      message: "Unit berhasil dibooking dengan masa tahan 6 bulan.",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
