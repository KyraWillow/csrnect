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
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

const SAMPLE_RECENT_REPORTS = [
  {
    id: "REP-001",
    namaProgram: "Pemberdayaan UMKM Pesisir & Bantuan Alat Pengering Ikan",
    kecamatan: "Ujungpangkah",
    kategori: "UMKM & Ekonomi",
    nominal: "Rp 350.000.000",
    tanggal: "18 Feb 2026",
    status: "verified",
  },
  {
    id: "REP-002",
    namaProgram: "Rehabilitasi Mangrove 2.000 Bibit Pesisir Manyar",
    kecamatan: "Manyar",
    kategori: "Lingkungan",
    nominal: "Rp 180.000.000",
    tanggal: "28 Feb 2026",
    status: "verified",
  },
  {
    id: "REP-003",
    namaProgram: "Bantuan Paving Jalan Desa & Sarana Air Bersih",
    kecamatan: "Bungah",
    kategori: "Infrastruktur & Fasilitas",
    nominal: "Rp 210.000.000",
    tanggal: "01 Mar 2026",
    status: "pending",
  },
];

const SAMPLE_BADGES = [
  { title: "Most Consistent", desc: "Melaporkan program CSR secara rutin setiap triwulan" },
  { title: "Education Partner", desc: "Kontribusi signifikan dalam program beasiswa vokasi industri" },
  { title: "Green Industry", desc: "Mendukung target pelestarian lingkungan dan penanaman pohon" },
];

export default function PerusahaanDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Ringkasan Kemitraan CSR
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Pantau realisasi program tanggung jawab sosial, status verifikasi pemerintah, dan reputasi perusahaan.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/perusahaan/lapor"
            className={buttonVariants({ size: "default" })}
          >
            + Buat Laporan CSR Baru
          </Link>
          <Link
            href="/perusahaan/bursa"
            className={buttonVariants({ variant: "outline", size: "default" })}
          >
            Bursa Kebutuhan Desa
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border shadow-xs">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Total Dana CSR Tervalidasi
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-foreground">
              Rp 530.000.000
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Akumulasi 2 program yang telah diverifikasi Pemkab
          </CardContent>
        </Card>

        <Card className="border-border shadow-xs">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Total Kegiatan Dilaporkan
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-foreground">
              3 Program
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            2 Disetujui &bull; 1 Menunggu Verifikasi
          </CardContent>
        </Card>

        <Card className="border-border shadow-xs">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Peringkat Leaderboard
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-foreground">
              Peringkat #8
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Kategori Industri Kabupaten Gresik
          </CardContent>
        </Card>

        <Card className="border-border shadow-xs">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Status Kepatuhan 2026
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              Tertib &amp; Aktif
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Sesuai regulasi UU No. 40 Tahun 2007
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-border shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="text-base font-bold">Laporan CSR Terkini</CardTitle>
                <CardDescription className="text-xs">
                  Daftar laporan program yang diajukan ke Pemerintah Kabupaten Gresik.
                </CardDescription>
              </div>
              <Link
                href="/perusahaan/riwayat"
                className="text-xs font-semibold text-primary hover:underline"
              >
                Lihat Semua &rarr;
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Program</TableHead>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Kecamatan</TableHead>
                    <TableHead>Nominal</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {SAMPLE_RECENT_REPORTS.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium text-foreground max-w-[200px] truncate">
                        {item.namaProgram}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {item.kategori}
                      </TableCell>
                      <TableCell className="text-xs">{item.kecamatan}</TableCell>
                      <TableCell className="text-xs font-semibold">{item.nominal}</TableCell>
                      <TableCell className="text-right">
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
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="border-border shadow-xs">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-bold">Lencana Reputasi &amp; Prestasi</CardTitle>
              <CardDescription className="text-xs">
                Apresiasi non-finansial dari Pemkab Gresik atas kepatuhan CSR.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {SAMPLE_BADGES.map((badge, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl border border-border bg-card space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-foreground">
                      {badge.title}
                    </span>
                    <Badge variant="secondary" className="text-[10px]">
                      Terverifikasi
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {badge.desc}
                  </p>
                </div>
              ))}
            </CardContent>
            <CardFooter className="pt-0">
              <p className="text-[11px] text-muted-foreground leading-normal">
                Lencana diberikan secara otomatis oleh sistem evaluasi kepatuhan BAPPEDA Kabupaten Gresik.
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
