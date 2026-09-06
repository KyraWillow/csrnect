import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CsrMap } from "@/components/home/csr-map";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const dynamic = "force-dynamic";

function formatCurrency(value: number | null) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value ?? 0));
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export default async function Home() {
  const supabase = await createClient();
  const [leaderboardResult, reportsResult, requestsResult, companiesResult] =
    await Promise.all([
      supabase
        .from("leaderboard_view")
        .select("*")
        .order("total_nominal", { ascending: false }),
      supabase
        .from("csr_reports")
        .select("*")
        .eq("status", "verified")
        .order("tanggal_pelaksanaan", { ascending: false }),
      supabase
        .from("csr_requests")
        .select("*")
        .eq("status", "open")
        .order("created_at", { ascending: false }),
      supabase.from("companies").select("id, nama_perusahaan"),
    ]);

  const hasError = Boolean(
    leaderboardResult.error ||
    reportsResult.error ||
    requestsResult.error ||
    companiesResult.error,
  );
  const leaderboard = leaderboardResult.data ?? [];
  const reports = reportsResult.data ?? [];
  const requests = requestsResult.data ?? [];
  const companyNames = new Map(
    (companiesResult.data ?? []).map((company) => [
      company.id,
      company.nama_perusahaan,
    ]),
  );
  const needs = requests
    .filter((request) => request.tipe === "kebutuhan")
    .slice(0, 3);
  const offers = requests
    .filter((request) => request.tipe === "tawaran")
    .slice(0, 3);
  const totalVerified = reports.reduce(
    (total, report) => total + Number(report.nominal ?? 0),
    0,
  );
  const districts = new Set(reports.map((report) => report.lokasi_kecamatan));
  const leaderboardByFrequency = [...leaderboard].sort(
    (a, b) => Number(b.total_program ?? 0) - Number(a.total_program ?? 0),
  );

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-border bg-card py-8 sm:py-12 md:py-18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="text-xs font-semibold">
                  Gresik Inovasi Kompetisi (GIK) 2026
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  Transparansi & Akuntabilitas
                </Badge>
              </div>
              <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Sistem Pemantauan & Kolaborasi CSR Kabupaten Gresik
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-lg">
                Menghubungkan Pemerintah Kabupaten Gresik, pelaku industri, dan
                masyarakat dalam satu ekosistem pelaporan berbasis bukti,
                pemantauan kepatuhan, serta pencocokan kebutuhan bantuan yang
                tepat sasaran.
              </p>
              <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  href="#peta"
                  className={buttonVariants({
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  Jelajahi Peta Sebaran
                </Link>
                <Link
                  href="#leaderboard"
                  className={buttonVariants({
                    variant: "outline",
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  Lihat Leaderboard Perusahaan
                </Link>
                <Link
                  href="/login"
                  className={buttonVariants({
                    variant: "ghost",
                    size: "lg",
                    className: "w-full sm:w-auto",
                  })}
                >
                  Masuk ke Portal
                </Link>
              </div>
              <div className="text-xs text-muted-foreground pt-2">
                Landasan Hukum: <strong>UU No. 40 Tahun 2007 Pasal 74</strong> &{" "}
                <strong>PP No. 47 Tahun 2012</strong>.
              </div>
            </div>
          </div>
        </section>

        {hasError && (
          <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
              Sebagian data publik belum dapat dimuat dari Supabase. Silakan
              muat ulang halaman.
            </div>
          </div>
        )}

        <section className="py-8 border-b border-border bg-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="p-4 pb-2 sm:p-6 sm:pb-2">
                  <CardDescription className="text-xs font-semibold uppercase tracking-wider">
                    Total Dana CSR Terverifikasi
                  </CardDescription>
                  <CardTitle className="text-2xl font-bold">
                    {formatCurrency(totalVerified)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  Akumulasi laporan berstatus verified
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="p-4 pb-2 sm:p-6 sm:pb-2">
                  <CardDescription className="text-xs font-semibold uppercase tracking-wider">
                    Program CSR Terealisasi
                  </CardDescription>
                  <CardTitle className="text-2xl font-bold">
                    {reports.length} Program
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  Program yang telah tervalidasi pemerintah
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="p-4 pb-2 sm:p-6 sm:pb-2">
                  <CardDescription className="text-xs font-semibold uppercase tracking-wider">
                    Perusahaan Melapor
                  </CardDescription>
                  <CardTitle className="text-2xl font-bold">
                    {
                      leaderboard.filter(
                        (company) => Number(company.total_program ?? 0) > 0,
                      ).length
                    }{" "}
                    Industri
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  Perusahaan dengan laporan CSR tervalidasi
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="p-4 pb-2 sm:p-6 sm:pb-2">
                  <CardDescription className="text-xs font-semibold uppercase tracking-wider">
                    Wilayah Terjangkau
                  </CardDescription>
                  <CardTitle className="text-2xl font-bold">
                    {districts.size} Kecamatan
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  Tercatat dari lokasi laporan tervalidasi
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="peta" className="py-12 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Peta Sebaran Realisasi CSR Kabupaten Gresik
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Visualisasi spasial titik penyaluran bantuan CSR yang telah
                diverifikasi pemerintah.
              </p>
            </div>
            <CsrMap />
          </div>
        </section>

        <section
          id="leaderboard"
          className="py-12 border-b border-border bg-muted/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold tracking-tight sm:text-3xl">
                  Leaderboard Kepatuhan & Kontribusi
                </h2>
                <Badge variant="outline" className="text-xs">
                  Transparansi Publik
                </Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Peringkat hanya menghitung laporan CSR yang sudah tervalidasi.
              </p>
            </div>
            <Tabs defaultValue="nominal">
              <TabsList className="mb-4 flex h-auto w-full justify-start gap-1 overflow-x-auto p-1 sm:w-auto">
                <TabsTrigger
                  value="nominal"
                  className="shrink-0 text-xs sm:text-sm"
                >
                  Berdasarkan Total Nominal
                </TabsTrigger>
                <TabsTrigger
                  value="frekuensi"
                  className="shrink-0 text-xs sm:text-sm"
                >
                  Berdasarkan Frekuensi
                </TabsTrigger>
              </TabsList>
              <TabsContent value="nominal">
                <LeaderboardTable items={leaderboard} frequency={false} />
              </TabsContent>
              <TabsContent value="frekuensi">
                <LeaderboardTable items={leaderboardByFrequency} frequency />
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section id="laporan" className="py-12 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Laporan Realisasi CSR Tervalidasi Terbaru
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Aktivitas yang telah melewati validasi bukti fisik dan
                  persetujuan pemerintah daerah.
                </p>
              </div>
            </div>
            {reports.length === 0 ? (
              <EmptyMessage text="Belum ada laporan CSR tervalidasi untuk ditampilkan." />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {reports.slice(0, 3).map((report) => (
                  <Card key={report.id} className="flex flex-col">
                    <CardHeader className="p-4 pb-3 sm:p-6 sm:pb-3">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {report.kategori}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="text-[10px] text-emerald-600 border-emerald-300 dark:text-emerald-400"
                        >
                          Terverifikasi
                        </Badge>
                      </div>
                      <CardTitle className="text-base font-bold line-clamp-2">
                        {report.judul}
                      </CardTitle>
                      <CardDescription className="text-xs font-medium text-foreground/80">
                        {companyNames.get(report.company_id) ??
                          "Perusahaan terdaftar"}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="text-xs space-y-1.5 text-muted-foreground">
                      <div className="flex justify-between gap-3">
                        <span>Lokasi:</span>
                        <strong className="text-foreground text-right">
                          Kec. {report.lokasi_kecamatan}
                        </strong>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span>Nilai:</span>
                        <strong className="text-foreground text-right">
                          {formatCurrency(report.nominal)}
                        </strong>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span>Tanggal:</span>
                        <span>{formatDate(report.tanggal_pelaksanaan)}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        <section
          id="matching"
          className="py-12 border-b border-border bg-muted/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Bursa Kemitraan: Kebutuhan & Tawaran CSR
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Pencocokan dua arah antara pengajuan kebutuhan dan tawaran
                program dari perusahaan.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RequestColumn
                title="Kebutuhan Terbuka"
                description="Pengajuan Desa / Warga"
                items={needs}
                action="Danai kebutuhan"
              />
              <RequestColumn
                title="Tawaran Program Terbuka"
                description="Dari Perusahaan"
                items={offers}
                action="Ajukan proposal"
              />
            </div>
          </div>
        </section>

        <section id="alur" className="py-12 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Alur Kerja Ekosistem CSR Tiga Pihak
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Prinsip kerja transparan yang menghubungkan masyarakat,
                industri, dan pemerintah.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                [
                  "1",
                  "Masyarakat & Desa",
                  "Pengajuan Kebutuhan Nyata",
                  "Mengajukan kebutuhan fasilitas, bantuan pendidikan, atau permodalan usaha melalui formulir terstruktur.",
                ],
                [
                  "2",
                  "Perusahaan / Industri",
                  "Penyaluran & Unggah Bukti",
                  "Menyalurkan bantuan langsung kepada penerima manfaat dan melaporkan bukti pelaksanaan.",
                ],
                [
                  "3",
                  "Pemerintah Daerah",
                  "Verifikasi & Pemantauan",
                  "Memvalidasi laporan sebelum data ditampilkan pada leaderboard dan peta publik.",
                ],
              ].map(([step, title, subtitle, text]) => (
                <Card key={step}>
                  <CardHeader>
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm mb-2">
                      {step}
                    </div>
                    <CardTitle className="text-base font-bold">
                      {title}
                    </CardTitle>
                    <CardDescription className="text-xs">
                      {subtitle}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-xs text-muted-foreground leading-relaxed">
                    {text}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Wujudkan Transparansi & Pemerataan CSR di Kabupaten Gresik
            </h2>
            <p className="max-w-2xl mx-auto text-sm text-muted-foreground">
              Daftarkan perusahaan Anda atau ajukan kebutuhan pembangunan desa
              melalui platform CSRnect.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="/register" className={buttonVariants({ size: "lg" })}>
                Daftar Akun Baru
              </Link>
              <Link
                href="/login"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Masuk ke Dashboard
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function EmptyMessage({ text }: { text: string }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
      {text}
    </div>
  );
}

function LeaderboardTable({
  items,
  frequency,
}: {
  items: {
    company_id: string | null;
    nama_perusahaan: string | null;
    sektor: string | null;
    total_nominal: number | null;
    total_program: number | null;
  }[];
  frequency: boolean;
}) {
  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto overscroll-x-contain">
          <Table className="min-w-162">
            <TableHeader>
              <TableRow>
                <TableHead>Peringkat</TableHead>
                <TableHead>Perusahaan</TableHead>
                <TableHead>Sektor</TableHead>
                <TableHead>
                  {frequency ? "Frekuensi" : "Total Program"}
                </TableHead>
                <TableHead>Total Kontribusi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="py-8 text-center text-muted-foreground"
                  >
                    Belum ada data leaderboard.
                  </TableCell>
                </TableRow>
              ) : (
                items.map((item, index) => (
                  <TableRow key={item.company_id ?? index}>
                    <TableCell className="font-bold text-center">
                      #{index + 1}
                    </TableCell>
                    <TableCell className="font-semibold">
                      {item.nama_perusahaan ?? "Perusahaan terdaftar"}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {item.sektor ?? "—"}
                    </TableCell>
                    <TableCell>{item.total_program ?? 0} kegiatan</TableCell>
                    <TableCell className="font-semibold">
                      {formatCurrency(item.total_nominal)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

function RequestColumn({
  title,
  description,
  items,
  action,
}: {
  title: string;
  description: string;
  items: {
    id: string;
    judul: string;
    kategori: string;
    deskripsi: string;
    estimasi_anggaran: number | null;
    lokasi_kecamatan: string;
    lokasi_desa: string | null;
  }[];
  action: string;
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-bold">
          {title}{" "}
          <span className="text-muted-foreground font-normal">
            ({description})
          </span>
        </h3>
        <Badge variant="outline" className="text-xs">
          Mencari Mitra
        </Badge>
      </div>
      {items.length === 0 ? (
        <EmptyMessage text={`Belum ada ${title.toLowerCase()}.`} />
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Card key={item.id}>
              <CardHeader className="p-4 pb-2 sm:p-6 sm:pb-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary" className="text-[10px]">
                    {item.kategori}
                  </Badge>
                  <span className="text-xs font-bold">
                    {formatCurrency(item.estimasi_anggaran)}
                  </span>
                </div>
                <CardTitle className="mt-2 text-sm">{item.judul}</CardTitle>
                <CardDescription className="text-xs">
                  {item.lokasi_desa ? `${item.lokasi_desa}, ` : ""}Kec.{" "}
                  {item.lokasi_kecamatan}
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground line-clamp-2">
                {item.deskripsi}
              </CardContent>
              <CardFooter className="pt-0">
                <Link
                  href="/login"
                  className={buttonVariants({
                    size: "xs",
                    variant: "outline",
                    className: "w-full sm:w-auto",
                  })}
                >
                  {action}
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
