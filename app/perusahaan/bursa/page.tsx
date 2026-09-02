"use client";

import { useState } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

const SAMPLE_VILLAGE_NEEDS = [
  {
    id: "REQ-01",
    judul: "Pengadaan Sarana Sumur Bor & Filterisasi Air Bersih",
    desa: "Desa Sukomulyo",
    kecamatan: "Manyar",
    kategori: "Infrastruktur & Fasilitas",
    estimasi: "Rp 180.000.000",
    target: "450 Kepala Keluarga",
    tanggal: "24 Feb 2026",
    deskripsi: "Kebutuhan mendesak penyediaan air bersih layak konsumsi saat musim kemarau untuk warga dusun pesisir.",
  },
  {
    id: "REQ-02",
    judul: "Pelatihan Digital Marketing & Bantuan Alat Kemasan Bandeng Presto",
    desa: "Desa Sungonlegowo",
    kecamatan: "Bungah",
    kategori: "UMKM & Ekonomi",
    estimasi: "Rp 95.000.000",
    target: "35 Pelaku Usaha Olahan Ikan",
    tanggal: "26 Feb 2026",
    deskripsi: "Peningkatan kualitas kemasan kedap udara (vacuum) dan standardisasi mutu produk UMKM olahan perikanan desa.",
  },
  {
    id: "REQ-03",
    judul: "Revitalisasi Ruang Belajar & Pengadaan 20 Unit Komputer PAUD/TK",
    desa: "Desa Sekapuk",
    kecamatan: "Ujungpangkah",
    kategori: "Pendidikan",
    estimasi: "Rp 140.000.000",
    target: "120 Anak Usia Dini & Pengajar",
    tanggal: "01 Mar 2026",
    deskripsi: "Renovasi atap bocor dan fasilitas penunjang pembelajaran digital anak usia dini di desa penyangga industri.",
  },
  {
    id: "REQ-04",
    judul: "Penanaman 5.000 Pohon Trembesi & Peneduh Jalan Lingkungan",
    desa: "Desa Krikilan",
    kecamatan: "Driyorejo",
    kategori: "Lingkungan",
    estimasi: "Rp 85.000.000",
    target: "Kawasan Pemukiman & Jalur Hijau",
    tanggal: "15 Feb 2026",
    deskripsi: "Pencegahan polusi udara debu industri dan penghijauan jalan poros desa sepanjang 4 kilometer.",
  },
];

export default function BursaKebutuhanPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [selectedKecamatan, setSelectedKecamatan] = useState<string>("Semua");

  const categories = [
    "Semua",
    "Infrastruktur & Fasilitas",
    "UMKM & Ekonomi",
    "Pendidikan",
    "Lingkungan",
  ];

  const filteredNeeds = SAMPLE_VILLAGE_NEEDS.filter((item) => {
    const matchesCat =
      selectedCategory === "Semua" ? true : item.kategori === selectedCategory;
    const matchesKec =
      selectedKecamatan === "Semua" ? true : item.kecamatan === selectedKecamatan;
    return matchesCat && matchesKec;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Bursa Kebutuhan CSR Desa
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Telusuri proposal kebutuhan riil masyarakat dan pemerintah desa di Kabupaten Gresik yang membutuhkan pendanaan CSR.
          </p>
        </div>

        <Link
          href="/perusahaan/lapor"
          className={buttonVariants({ size: "default" })}
        >
          + Lapor Program Mandiri
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:bg-muted"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground whitespace-nowrap">Filter Wilayah:</span>
          <select
            value={selectedKecamatan}
            onChange={(e) => setSelectedKecamatan(e.target.value)}
            className="h-8 rounded-lg border border-border bg-background px-2.5 py-1 text-xs outline-none"
          >
            <option value="Semua">Seluruh Kecamatan</option>
            <option value="Manyar">Kec. Manyar</option>
            <option value="Bungah">Kec. Bungah</option>
            <option value="Ujungpangkah">Kec. Ujungpangkah</option>
            <option value="Driyorejo">Kec. Driyorejo</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredNeeds.map((need) => (
          <Card key={need.id} className="border-border shadow-xs flex flex-col justify-between">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2 mb-2">
                <Badge variant="secondary" className="text-xs">
                  {need.kategori}
                </Badge>
                <span className="text-xs font-bold text-foreground">
                  Estimasi: {need.estimasi}
                </span>
              </div>
              <CardTitle className="text-base font-bold">
                {need.judul}
              </CardTitle>
              <CardDescription className="text-xs font-medium text-foreground/80">
                Diajukan oleh: {need.desa} &bull; Kec. {need.kecamatan}
              </CardDescription>
            </CardHeader>

            <CardContent className="text-xs text-muted-foreground space-y-2 pb-4">
              <p className="leading-relaxed">{need.deskripsi}</p>
              <div className="pt-2 border-t border-border flex justify-between text-[11px]">
                <span>Target Manfaat: <strong>{need.target}</strong></span>
                <span>Diajukan: {need.tanggal}</span>
              </div>
            </CardContent>

            <CardFooter className="pt-3 border-t border-border flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Status: <strong>Mencari Mitra</strong></span>
              <Link
                href="/perusahaan/lapor"
                className={buttonVariants({ size: "sm" })}
              >
                Danai Proposal Ini &rarr;
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
