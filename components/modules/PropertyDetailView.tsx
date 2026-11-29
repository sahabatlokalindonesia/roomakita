"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  MapPin,
  Building,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  LayoutGrid,
  ArrowRight,
  Edit2,
  Save,
  Upload,
  Plus,
  Trash2,
  CheckCircle2,
  Bed,
  Bath,
  Maximize,
  RotateCcw,
} from "lucide-react";
import { DemoProperty, DemoKavling } from "@/lib/data";
import { formatRupiah } from "@/lib/format";
import { KprCalculator } from "@/components/modules/KprCalculator";

interface Props {
  property: DemoProperty;
  kavlings: DemoKavling[];
}

export function PropertyDetailView({ property, kavlings }: Props) {
  const storageKey = `prop_detail_${property.id}`;

  // Default values based on Sikumbang reference
  const defaultData = {
    idLokasi: `PLI0320122026T002`,
    title: property.title,
    developer: property.developer,
    location: property.location,
    kantor: {
      alamat: "JALAN EMPAT LIMA BLOK C RT.02/01, NOMOR 84, PELAIHARI, SARANG HALANG",
      telp: "081348444888",
      email: "berkahanggaraputri@gmail.com",
      website: "anugerah.residence",
      whatsapp: "628115170077",
    },
    fotos: {
      gerbang: property.imageUrl,
      rumahContoh: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
      posisiTengah: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    },
    tipeRumah: {
      nama: `Tipe ${property.buildingArea} (${property.price <= 200_000_000 ? "subsidi" : "komersil"})`,
      harga: property.price,
      luasBangunan: property.buildingArea,
      luasLahan: property.landArea,
      kamarTidur: property.bedrooms,
      kamarMandi: property.bathrooms,
      fotoDepan: property.imageUrl,
      fotoDenah: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      spesifikasi: {
        atap: "Multiroof & Rangka Baja Ringan",
        dinding: "Bata hebel atau bata ringan diplester, acian dan dicat",
        lantaiPondasi: "Full Keramik 40x40 & Batu Gunung diplester",
      },
    },
  };

  const [data, setData] = useState(defaultData);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<"foto" | "peta">("foto");

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setData(JSON.parse(saved));
    } catch {
      // fallback to default
    }
  }, [storageKey]);

  const handleSave = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
      setIsEditing(false);
      alert("Perubahan data berhasil disimpan!");
    } catch {
      alert("Gagal menyimpan ke penyimpanan lokal.");
    }
  };

  const handleReset = () => {
    if (confirm("Kembalikan data perumahan ke setelan awal?")) {
      setData(defaultData);
      localStorage.removeItem(storageKey);
      setIsEditing(false);
    }
  };

  const handleImageUpload = (field: "gerbang" | "rumahContoh" | "posisiTengah" | "fotoDepan" | "fotoDenah", file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const url = e.target?.result as string;
      if (field === "fotoDepan" || field === "fotoDenah") {
        setData((prev) => ({
          ...prev,
          tipeRumah: { ...prev.tipeRumah, [field]: url },
        }));
      } else {
        setData((prev) => ({
          ...prev,
          fotos: { ...prev.fotos, [field]: url },
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const subTotal = kavlings.filter((k) => k.kategori === "subsidi").length;
  const subTerjual = kavlings.filter((k) => k.kategori === "subsidi" && k.status === "terjual").length;
  const komTotal = kavlings.filter((k) => k.kategori === "komersil").length;
  const komTerjual = kavlings.filter((k) => k.kategori === "komersil" && k.status === "terjual").length;

  return (
    <div className="flex flex-col gap-6">
      {/* Admin / User Edit Toggle Toolbar */}
      <div className="bg-white border border-[#E2E8F0] rounded-lg p-3 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-xs font-bold text-[#0F172A]">Mode Pengelolaan Data Perumahan</span>
          <span className="text-[11px] text-[#64748B] hidden sm:inline">&bull; Bebas edit teks, foto & spesifikasi teknis</span>
        </div>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleSave}
                className="px-3 py-1.5 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Save className="w-3.5 h-3.5" /> Simpan Perubahan
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-[#0F172A] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Default
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 rounded-md text-xs text-[#64748B] hover:bg-slate-100 cursor-pointer"
              >
                Batal
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="px-3 py-1.5 rounded-md bg-[#0099E5] hover:bg-[#0084C7] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Edit2 className="w-3.5 h-3.5" /> Edit & Upload Data
            </button>
          )}
        </div>
      </div>

      {/* TOP HEADER matching Sikumbang Screenshot 3 */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 shadow-xs flex flex-col lg:flex-row justify-between items-start gap-6">
        <div className="flex-1 flex flex-col gap-2">
          {isEditing ? (
            <input
              type="text"
              value={data.title}
              onChange={(e) => setData({ ...data, title: e.target.value })}
              className="text-2xl font-extrabold text-[#0F172A] border border-[#E2E8F0] p-2 rounded w-full"
            />
          ) : (
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              {data.title.toUpperCase()}
            </h1>
          )}

          <div className="flex flex-col gap-1 text-xs text-[#64748B]">
            <p>
              <strong className="text-[#0F172A]">ID Lokasi :</strong>{" "}
              {isEditing ? (
                <input
                  type="text"
                  value={data.idLokasi}
                  onChange={(e) => setData({ ...data, idLokasi: e.target.value })}
                  className="border border-[#E2E8F0] px-2 py-0.5 rounded text-xs ml-1"
                />
              ) : (
                <span className="font-mono text-[#0099E5] font-semibold">{data.idLokasi}</span>
              )}
            </p>
            <p>
              <strong className="text-[#0F172A]">Lokasi :</strong>{" "}
              {isEditing ? (
                <input
                  type="text"
                  value={data.location}
                  onChange={(e) => setData({ ...data, location: e.target.value })}
                  className="border border-[#E2E8F0] px-2 py-0.5 rounded text-xs ml-1 w-full max-w-md"
                />
              ) : (
                data.location
              )}
            </p>
            <p>
              <strong className="text-[#0F172A]">Pengembang :</strong>{" "}
              {isEditing ? (
                <input
                  type="text"
                  value={data.developer}
                  onChange={(e) => setData({ ...data, developer: e.target.value })}
                  className="border border-[#E2E8F0] px-2 py-0.5 rounded text-xs ml-1"
                />
              ) : (
                data.developer
              )}
            </p>
          </div>
        </div>

        {/* Status Rumah Box matching Screenshot 3 */}
        <div className="w-full lg:w-80 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg p-4 flex flex-col gap-3">
          <h3 className="text-sm font-bold text-[#0F172A] pb-2 border-b border-[#E2E8F0]">
            Status Rumah
          </h3>
          <div className="flex flex-col gap-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Subsidi :</span>
              <span className="font-bold text-[#0F172A]">{subTotal} Unit</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Terjual Subsidi :</span>
              <span className="font-bold text-red-600">{subTerjual} Unit</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Komersil :</span>
              <span className="font-bold text-[#0F172A]">{komTotal} Unit</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Terjual Komersil :</span>
              <span className="font-bold text-red-600">{komTerjual} Unit</span>
            </div>
          </div>

          <Link
            href={`/listing/${property.id}/siteplan`}
            className="w-full py-2.5 rounded-md bg-[#0099E5] hover:bg-[#0084C7] text-white text-xs font-bold text-center transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer mt-1"
          >
            <LayoutGrid className="w-4 h-4" />
            Lihat Siteplan Digital
          </Link>
        </div>
      </div>

      {/* SECTION TABS: Peta Lokasi | Foto Lokasi */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 shadow-xs flex flex-col gap-4">
        <div className="flex items-center gap-6 border-b border-[#E2E8F0] pb-2">
          <button
            type="button"
            onClick={() => setActiveTab("foto")}
            className={`text-sm font-bold pb-2 cursor-pointer transition-colors ${
              activeTab === "foto"
                ? "text-[#0099E5] border-b-2 border-[#0099E5]"
                : "text-[#64748B] hover:text-[#0F172A]"
            }`}
          >
            Foto Lokasi
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("peta")}
            className={`text-sm font-bold pb-2 cursor-pointer transition-colors ${
              activeTab === "peta"
                ? "text-[#0099E5] border-b-2 border-[#0099E5]"
                : "text-[#64748B] hover:text-[#0F172A]"
            }`}
          >
            Peta Lokasi
          </button>
        </div>

        {activeTab === "foto" ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { key: "gerbang" as const, title: "Foto Gerbang/Jalan Utama", url: data.fotos.gerbang },
              { key: "rumahContoh" as const, title: "Foto Rumah Contoh", url: data.fotos.rumahContoh },
              { key: "posisiTengah" as const, title: "Foto Posisi Tengah Lokasi", url: data.fotos.posisiTengah },
            ].map((f) => (
              <div key={f.key} className="flex flex-col gap-2">
                <div className="relative rounded-lg overflow-hidden h-52 bg-[#E2E8F0] border border-[#E2E8F0]">
                  <img src={f.url} alt={f.title} className="w-full h-full object-cover" />
                  {isEditing && (
                    <label className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white text-xs font-bold cursor-pointer hover:bg-black/60">
                      <Upload className="w-5 h-5 mb-1" /> Ganti Foto
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => e.target.files?.[0] && handleImageUpload(f.key, e.target.files[0])}
                      />
                    </label>
                  )}
                </div>
                <p className="text-xs font-semibold text-[#0F172A] text-center">{f.title}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-64 rounded-lg bg-[#E2E8F0] border border-[#E2E8F0] flex items-center justify-center text-[#64748B] text-xs font-medium">
            <div className="flex flex-col items-center gap-2">
              <MapPin className="w-8 h-8 text-[#0099E5] animate-bounce" />
              <span>Titik Koordinat Lokasi: {data.location}</span>
            </div>
          </div>
        )}
      </div>

      {/* KANTOR PEMASARAN matching Screenshot 5 */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 shadow-xs flex flex-col gap-3">
        <h3 className="text-sm font-bold text-[#0F172A] tracking-tight">Kantor Pemasaran</h3>
        <div className="flex flex-col gap-1 text-xs text-[#0F172A]">
          {isEditing ? (
            <textarea
              value={data.kantor.alamat}
              onChange={(e) => setData({ ...data, kantor: { ...data.kantor, alamat: e.target.value } })}
              rows={2}
              className="border border-[#E2E8F0] p-2 rounded text-xs w-full"
            />
          ) : (
            <p className="font-medium text-[#64748B]">{data.kantor.alamat}</p>
          )}

          <div className="flex items-center gap-2 mt-2">
            <Phone className="w-3.5 h-3.5 text-[#0099E5]" />
            <span className="text-[#64748B]">Telp :</span>
            {isEditing ? (
              <input
                type="text"
                value={data.kantor.telp}
                onChange={(e) => setData({ ...data, kantor: { ...data.kantor, telp: e.target.value } })}
                className="border border-[#E2E8F0] px-2 py-0.5 rounded text-xs"
              />
            ) : (
              <span className="font-semibold">{data.kantor.telp}</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-[#0099E5]" />
            <span className="text-[#64748B]">Email :</span>
            {isEditing ? (
              <input
                type="text"
                value={data.kantor.email}
                onChange={(e) => setData({ ...data, kantor: { ...data.kantor, email: e.target.value } })}
                className="border border-[#E2E8F0] px-2 py-0.5 rounded text-xs"
              />
            ) : (
              <span className="font-semibold">{data.kantor.email}</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-[#0099E5]" />
            <span className="text-[#64748B]">Website :</span>
            {isEditing ? (
              <input
                type="text"
                value={data.kantor.website}
                onChange={(e) => setData({ ...data, kantor: { ...data.kantor, website: e.target.value } })}
                className="border border-[#E2E8F0] px-2 py-0.5 rounded text-xs"
              />
            ) : (
              <span className="font-semibold">{data.kantor.website}</span>
            )}
          </div>
        </div>

        <div className="mt-2">
          <a
            href={`https://wa.me/${data.kantor.whatsapp}?text=Halo%20saya%20tertarik%20dengan%20${encodeURIComponent(data.title)}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-colors shadow-xs"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Kantor Pemasaran
          </a>
        </div>
      </div>

      {/* TIPE RUMAH matching Screenshot 5 */}
      <div className="bg-white rounded-lg border border-[#E2E8F0] p-6 shadow-xs flex flex-col gap-4">
        <h3 className="text-sm font-bold text-[#0F172A] tracking-tight">Tipe Rumah</h3>

        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold text-[#0F172A]">
            1. {data.tipeRumah.nama}
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Foto Rumah Tampak Depan */}
            <div className="md:col-span-4 flex flex-col gap-1.5">
              <div className="relative rounded-lg overflow-hidden h-56 bg-[#E2E8F0] border border-[#E2E8F0]">
                <img src={data.tipeRumah.fotoDepan} alt="Foto Rumah" className="w-full h-full object-cover" />
                {isEditing && (
                  <label className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white text-xs font-bold cursor-pointer hover:bg-black/60">
                    <Upload className="w-4 h-4 mb-1" /> Ganti Tampak Depan
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && handleImageUpload("fotoDepan", e.target.files[0])}
                    />
                  </label>
                )}
              </div>
              <p className="text-[11px] text-[#64748B] text-center">Foto Rumah Tampak Depan</p>
            </div>

            {/* Foto Denah Rencana Arsitektur */}
            <div className="md:col-span-4 flex flex-col gap-1.5">
              <div className="relative rounded-lg overflow-hidden h-56 bg-white border border-[#E2E8F0] p-2 flex items-center justify-center">
                <img src={data.tipeRumah.fotoDenah} alt="Denah Rencana" className="max-h-full max-w-full object-contain" />
                {isEditing && (
                  <label className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white text-xs font-bold cursor-pointer hover:bg-black/60">
                    <Upload className="w-4 h-4 mb-1" /> Ganti Denah Rencana
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && handleImageUpload("fotoDenah", e.target.files[0])}
                    />
                  </label>
                )}
              </div>
              <p className="text-[11px] text-[#64748B] text-center">Denah Rencana & Tata Ruang</p>
            </div>

            {/* Spek & Harga Info */}
            <div className="md:col-span-4 flex flex-col gap-2.5 text-xs text-[#0F172A]">
              <div className="pb-2 border-b border-[#E2E8F0]">
                <span className="text-[#64748B] block text-[11px]">Harga :</span>
                {isEditing ? (
                  <input
                    type="number"
                    value={data.tipeRumah.harga}
                    onChange={(e) => setData({ ...data, tipeRumah: { ...data.tipeRumah, harga: Number(e.target.value) } })}
                    className="border border-[#E2E8F0] p-1 rounded text-xs w-full font-bold"
                  />
                ) : (
                  <span className="text-base font-extrabold text-[#0099E5]">
                    {formatRupiah(data.tipeRumah.harga)}
                  </span>
                )}
              </div>

              <div>
                <span className="text-[#64748B] block text-[11px]">Luas Bangunan :</span>
                <span className="font-semibold">{data.tipeRumah.luasBangunan} m²</span>
              </div>

              <div>
                <span className="text-[#64748B] block text-[11px]">Luas Lahan :</span>
                <span className="font-semibold">{data.tipeRumah.luasLahan} m²</span>
              </div>

              <div>
                <span className="text-[#64748B] block text-[11px]">Kamar Tidur :</span>
                <span className="font-semibold">{data.tipeRumah.kamarTidur}</span>
              </div>

              <div>
                <span className="text-[#64748B] block text-[11px]">Kamar Mandi :</span>
                <span className="font-semibold">{data.tipeRumah.kamarMandi}</span>
              </div>
            </div>
          </div>

          {/* Spesifikasi Teknis matching Screenshot 5 */}
          <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex flex-col gap-2">
            <h5 className="text-xs font-bold text-[#0F172A]">Spesifikasi Teknis</h5>
            <div className="flex flex-col gap-1.5 text-xs">
              <div>
                <p className="font-semibold text-[#0F172A]">a. Atap</p>
                {isEditing ? (
                  <input
                    type="text"
                    value={data.tipeRumah.spesifikasi.atap}
                    onChange={(e) => setData({ ...data, tipeRumah: { ...data.tipeRumah, spesifikasi: { ...data.tipeRumah.spesifikasi, atap: e.target.value } } })}
                    className="border border-[#E2E8F0] p-1 rounded text-xs w-full"
                  />
                ) : (
                  <p className="text-[#64748B]">{data.tipeRumah.spesifikasi.atap}</p>
                )}
              </div>

              <div>
                <p className="font-semibold text-[#0F172A]">b. Dinding</p>
                {isEditing ? (
                  <input
                    type="text"
                    value={data.tipeRumah.spesifikasi.dinding}
                    onChange={(e) => setData({ ...data, tipeRumah: { ...data.tipeRumah, spesifikasi: { ...data.tipeRumah.spesifikasi, dinding: e.target.value } } })}
                    className="border border-[#E2E8F0] p-1 rounded text-xs w-full"
                  />
                ) : (
                  <p className="text-[#64748B]">{data.tipeRumah.spesifikasi.dinding}</p>
                )}
              </div>

              <div>
                <p className="font-semibold text-[#0F172A]">c. Lantai & Pondasi</p>
                {isEditing ? (
                  <input
                    type="text"
                    value={data.tipeRumah.spesifikasi.lantaiPondasi}
                    onChange={(e) => setData({ ...data, tipeRumah: { ...data.tipeRumah, spesifikasi: { ...data.tipeRumah.spesifikasi, lantaiPondasi: e.target.value } } })}
                    className="border border-[#E2E8F0] p-1 rounded text-xs w-full"
                  />
                ) : (
                  <p className="text-[#64748B]">{data.tipeRumah.spesifikasi.lantaiPondasi}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPR Calculator & Direct Booking Action */}
      <KprCalculator propertyPrice={data.tipeRumah.harga} />
    </div>
  );
}

