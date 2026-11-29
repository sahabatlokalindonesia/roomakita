import { NextResponse } from "next/server";
import { store } from "@/lib/data";
import { calculateCommissionSplit, type UplineMember } from "@/lib/commission";
import { StageStatus } from "@prisma/client";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ trxId: string }> }
) {
  try {
    const { trxId } = await params;
    const body = await request.json();
    const { nextStage } = body;

    const validStages: StageStatus[] = [
      "BOOKING_FEE",
      "BERKAS_KPR",
      "SLIK_OJK",
      "SP3K_BANK",
      "ESCROW_SYNC",
      "AKAD_KREDIT",
      "AJB_DISBURSE",
      "BAST_KUNCI",
    ];

    if (!validStages.includes(nextStage)) {
      return NextResponse.json({ error: "StageStatus tidak valid." }, { status: 400 });
    }

    const success = store.updateTransactionStage(trxId, nextStage as StageStatus);
    if (!success) {
      return NextResponse.json({ error: "Transaksi tidak ditemukan." }, { status: 404 });
    }

    const trx = store.getTransaction(trxId);

    // Titik Pemicu Komisi Transaksi 3% & Four-Eyes Approval (Tahap 7: AJB_DISBURSE)
    if (nextStage === "AJB_DISBURSE" && trx && trx.property) {
      // 1. Registrasi Approval Four-Eyes
      const existingAppr = store.approvals.find(
        (a) => a.transactionId === trxId && a.actionType === "AJB_SIGNOFF"
      );
      if (!existingAppr) {
        store.approvals.unshift({
          id: `appr-${Date.now()}`,
          transactionId: trxId,
          makerId: "usr-hendra-maker",
          checkerId: null,
          actionType: "AJB_SIGNOFF",
          isApproved: false,
          notes: "Penandatanganan AJB Notaris & pelepasan hak membutuhkan Checker Legal signoff (Four-Eyes Principle).",
          createdAt: new Date().toISOString(),
        });
      }

      // 2. Mesin Kalkulasi Komisi Properti 3%
      // Mengambil snapshot 5 level upline
      const uplines = [
        (store.getUser("usr-sayyid") as unknown as UplineMember) ?? null,
        (store.getUser("usr-budi") as unknown as UplineMember) ?? null,
        (store.getUser("usr-dina") as unknown as UplineMember) ?? null,
      ];

      const commResult = calculateCommissionSplit(trx.property.price, uplines);

      // 3. Catat ke Buku Besar (Append-Only WalletLedger) dengan status isVested = true
      commResult.levels.forEach((lvl) => {
        if (lvl.isQualified && lvl.uplineMember) {
          store.addLedgerEntry({
            userId: lvl.uplineMember.id,
            type: "CREDIT",
            amountGross: lvl.amountGross,
            taxDeduction: lvl.taxDeduction,
            amountNet: lvl.amountNet,
            description: `Komisi L${lvl.level} AJB Properti: ${trx.property?.title} (Bersih setelah PPh 21 ${lvl.taxRate * 100}%)`,
            referenceUnit: trx.property?.id,
            isVested: true,
          });
        }
      });
    }

    return NextResponse.json({
      success: true,
      transactionId: trxId,
      currentStage: nextStage,
      message: `Tahap transaksi berhasil diperbarui ke ${nextStage}`,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal Server Error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
