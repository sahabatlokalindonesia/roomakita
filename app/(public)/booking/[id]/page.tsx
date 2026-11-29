import React, { Suspense } from "react";
import Link from "next/link";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { INITIAL_PROPERTIES } from "@/lib/data";
import { BookingFormClient } from "./BookingFormClient";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return INITIAL_PROPERTIES.map((p) => ({ id: p.id }));
}

export default async function BookingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property =
    INITIAL_PROPERTIES.find((p) => p.id === id) || INITIAL_PROPERTIES[0];

  return (
    <div className="min-h-screen w-full max-w-full flex flex-col bg-[#F8FAFC] overflow-x-hidden">
      <Navbar />

      <main className="w-full max-w-4xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-6 flex-1">
        <Link
          href={`/listing/${property.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#0F172A]"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Detail Properti
        </Link>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold text-[#0099E5] uppercase tracking-wider">
            Checkout Booking Unit
          </span>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">
            Kunci Hak Pembelian Unit Rumah
          </h1>
          <p className="text-xs text-[#64748B]">
            Dapatkan hak tahan eksklusif 6 bulan (180 hari) agar unit tidak ditawarkan ke konsumen lain.
          </p>
        </div>

        <Suspense fallback={<div className="p-8 text-center text-xs text-[#64748B]">Memuat data booking...</div>}>
          <BookingFormClient property={property} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
