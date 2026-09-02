"use client";

import { useState } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardContent,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

const SAMPLE_ALL_REPORTS = [
  {
    id: "REP-2026-001",
    namaProgram: "Pemberdayaan UMKM Pesisir & Bantuan Alat Pengering Ikan",
    kategori: "UMKM & Ekonomi",
    kecamatan: "Ujungpangkah",
    penerima: "KUB Nelayan Makmur (45 KK)",
    nominal: "Rp 350.000.000",
    tanggal: "18 Feb 2026",
    status: "verified",
    catatan: "Dokumen kuitansi dan foto penyerahan lengkap. Laporan telah dipublikasikan di Leaderboard.",
  },
  {
    id: "REP-2026-002",
    namaProgram: "Rehabilitasi Mangrove 2.000 Bibit Pesisir Manyar",
    kategori: "Lingkungan",
    kecamatan: "Manyar",
    penerima: "Masyarakat Pesisir Manyar Rejo",
    nominal: "Rp 180.000.000",
    tanggal: "28 Feb 2026",
    status: "verified",
    catatan: "Berita acara serah terima valid. Koordinat geo-tagging sesuai peta sebaran.",
  },
  {
    id: "REP-2026-003",
    namaProgram: "Bantuan Paving Jalan Desa & Sarana Air Bersih",
    kategori: "Infrastruktur & Fasilitas",
    kecamatan: "Bungah",
    penerima: "Warga Dusun Sukomulyo",
    nominal: "Rp 210.000.000",
    tanggal: "01 Mar 2026",
    status: "pending",
    catatan: "Sedang dalam antrean review oleh Dinas Lingkungan Hidup / BAPPEDA Kab. Gresik.",
  },
  {
    id: "REP-2025-014",
    namaProgram: "Pelatihan Keterampilan Menjahit & Bantuan 15 Mesin Jahit",
    kategori: "Pendidikan",
    kecamatan: "Driyorejo",
    penerima: "Ibu-Ibu PKK Desa Tenaru",
    nominal: "Rp 95.000.000",
    tanggal: "12 Des 2025",
    status: "verified",
    catatan: "Program terealisasi penuh pada periode triwulan IV 2025.",
  },
];

export default function RiwayatLaporanPage() {
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredReports = SAMPLE_ALL_REPORTS.filter((item) => {
    const matchesStatus =
      filterStatus === "all" ? true : item.status === filterStatus;
    const matchesSearch =
      item.namaProgram.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.kecamatan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Riwayat Pelaporan CSR
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Daftar lengkap seluruh program CSR yang telah dilaporkan beserta catatan evaluasi dari verifikator pemerintah.
          </p>
        </div>

        <Link
          href="/perusahaan/lapor"
          className={buttonVariants({ size: "default" })}
        >
          + Buat Laporan Baru
        </Link>
      </div>

      <Card className="border-border shadow-xs">
        <CardHeader className="pb-4 border-b border-border">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setFilterStatus("all")}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  filterStatus === "all"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:bg-muted"
                }`}
              >
                Semua Status ({SAMPLE_ALL_REPORTS.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterStatus("verified")}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  filterStatus === "verified"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:bg-muted"
                }`}
              >
                Tervalidasi (
                {SAMPLE_ALL_REPORTS.filter((r) => r.status === "verified").length}
                )
              </button>
              <button
                type="button"
                onClick={() => setFilterStatus("pending")}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  filterStatus === "pending"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:bg-muted"
                }`}
              >
                Menunggu Review (
                {SAMPLE_ALL_REPORTS.filter((r) => r.status === "pending").length}
                )
              </button>
            </div>

            <div className="w-full sm:w-64">
              <Input
                placeholder="Cari nama program / kecamatan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-8 text-xs"
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-28">ID Laporan</TableHead>
                <TableHead>Program CSR</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Lokasi</TableHead>
                <TableHead>Nominal</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Catatan Verifikator</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground text-xs">
                    Tidak ada laporan yang sesuai dengan filter.
                  </TableCell>
                </TableRow>
              ) : (
                filteredReports.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {item.id}
                    </TableCell>
                    <TableCell>
                      <div className="font-bold text-sm text-foreground">
                        {item.namaProgram}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Penerima: {item.penerima} &bull; {item.tanggal}
                      </div>
                    </TableCell>
                    <TableCell className="text-xs">
                      <Badge variant="secondary" className="text-[10px]">
                        {item.kategori}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs font-medium">
                      Kec. {item.kecamatan}
                    </TableCell>
                    <TableCell className="text-xs font-bold text-foreground">
                      {item.nominal}
                    </TableCell>
                    <TableCell>
                      {item.status === "verified" ? (
                        <Badge variant="secondary" className="text-xs text-emerald-700 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300">
                          Tervalidasi
                        </Badge>
                      ) : item.status === "pending" ? (
                        <Badge variant="outline" className="text-xs text-amber-700 border-amber-300 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-300">
                          Menunggu Review
                        </Badge>
                      ) : (
                        <Badge variant="destructive" className="text-xs">
                          Ditolak
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right text-xs text-muted-foreground max-w-xs truncate" title={item.catatan}>
                      {item.catatan}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
