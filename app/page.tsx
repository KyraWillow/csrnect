import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CsrMap } from "@/components/home/csr-map";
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
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

const LEADERBOARD_NOMINAL = [
  {
    rank: 1,
    nama: "PT Petrokimia Gresik",
    sektor: "Pupuk & Kimia",
    program: 28,
    nominal: "Rp 5.420.000.000",
    badge: "Most Impactful",
  },
  {
    rank: 2,
    nama: "PT Semen Indonesia (Persero) Tbk",
    sektor: "Bahan Bangunan / Semen",
    program: 24,
    nominal: "Rp 4.850.000.000",
    badge: "Education Contributor",
  },
  {
    rank: 3,
    nama: "PT Berkah Manyar Sejahtera (JIIPE)",
    sektor: "Kawasan Industri",
    program: 18,
    nominal: "Rp 3.120.000.000",
    badge: "Green Industry",
  },
  {
    rank: 4,
    nama: "PT Smelting",
    sektor: "Pengolahan Mineral & Logam",
    program: 14,
    nominal: "Rp 2.450.000.000",
    badge: "Health Pioneer",
  },
  {
    rank: 5,
    nama: "PT Wilmar Nabati Indonesia",
    sektor: "Agroindustri & Pangan",
    program: 16,
    nominal: "Rp 1.950.000.000",
    badge: "Community Champion",
  },
];

const LEADERBOARD_FREKUENSI = [
  {
    rank: 1,
    nama: "PT Varia Usaha",
    sektor: "Transportasi & Logistik",
    frekuensi: "34 Kegiatan",
    nominal: "Rp 780.000.000",
    badge: "Most Consistent",
  },
  {
    rank: 2,
    nama: "PT Petrokimia Gresik",
    sektor: "Pupuk & Kimia",
    frekuensi: "28 Kegiatan",
    nominal: "Rp 5.420.000.000",
    badge: "High Frequency",
  },
  {
    rank: 3,
    nama: "PT Semen Indonesia (Persero) Tbk",
    sektor: "Bahan Bangunan / Semen",
    frekuensi: "24 Kegiatan",
    nominal: "Rp 4.850.000.000",
    badge: "Active Partner",
  },
  {
    rank: 4,
    nama: "PT Swabina Gatra",
    sektor: "Jasa Pengelolaan & Alih Daya",
    frekuensi: "21 Kegiatan",
    nominal: "Rp 540.000.000",
    badge: "Local Empowerment",
  },
  {
    rank: 5,
    nama: "PT Maspion Industrial Estate",
    sektor: "Manufaktur & Kawasan",
    frekuensi: "19 Kegiatan",
    nominal: "Rp 1.250.000.000",
    badge: "Reliable Contributor",
  },
];

const RECENT_REPORTS = [
  {
    id: "rep-1",
    namaProgram: "Pemberdayaan UMKM Pesisir & Bantuan Alat Pengering Ikan",
    perusahaan: "PT Petrokimia Gresik",
    kecamatan: "Kec. Ujungpangkah",
    kategori: "UMKM & Ekonomi",
    nominal: "Rp 350.000.000",
    tanggal: "18 Februari 2026",
    bukti: "Foto Lapangan & Kuitansi Terverifikasi",
  },
  {
    id: "rep-2",
    namaProgram: "Rehabilitasi Mangrove & Konservasi Kawasan Pantai Manyar",
    perusahaan: "PT Berkah Manyar Sejahtera (JIIPE)",
    kecamatan: "Kec. Manyar",
    kategori: "Lingkungan",
    nominal: "Rp 620.000.000",
    tanggal: "02 Maret 2026",
    bukti: "Berita Acara & Geo-Tagging Terverifikasi",
  },
  {
    id: "rep-3",
    namaProgram: "Beasiswa Pendidikan Vokasi Industri untuk Pemuda Desa",
    perusahaan: "PT Semen Indonesia (Persero) Tbk",
    kecamatan: "Kec. Kebomas",
    kategori: "Pendidikan",
    nominal: "Rp 850.000.000",
    tanggal: "24 Januari 2026",
    bukti: "SK Penerima & Bukti Transfer Terverifikasi",
  },
];

const OPEN_NEEDS = [
  {
    id: "need-1",
    judul: "Pengadaan Sarana Sumur Bor & Filter Air Bersih",
    pemohon: "Pemerintah Desa Sukomulyo",
    kecamatan: "Kec. Manyar",
    estimasi: "Rp 180.000.000",
    kategori: "Infrastruktur & Fasilitas",
    penerima: "450 Kepala Keluarga",
  },
  {
    id: "need-2",
    judul: "Pelatihan Digital Marketing & Modal Alat Produksi Bandeng Presto",
    pemohon: "Kelompok Usaha Bersama (KUB) Bahari",
    kecamatan: "Kec. Bungah",
    estimasi: "Rp 95.000.000",
    kategori: "UMKM & Ekonomi",
    penerima: "35 Pelaku Usaha Lokal",
  },
];

const OPEN_OFFERS = [
  {
    id: "offer-1",
    judul: "Program Bantuan Inkubasi Bisnis & Sertifikasi Halal UMKM 2026",
    perusahaan: "PT Petrokimia Gresik",
    kuota: "10 Desa / Kelompok",
    kategori: "UMKM & Ekonomi",
    cakupan: "Kabupaten Gresik",
  },
  {
    id: "offer-2",
    judul: "Penanaman 10.000 Bibit Pohon Peneduh & Hijau Industri",
    perusahaan: "PT Berkah Manyar Sejahtera (JIIPE)",
    kuota: "5 Kecamatan Penyangga",
    kategori: "Lingkungan",
    cakupan: "Kec. Manyar, Bungah, Sidayu",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        <section className="border-b border-border bg-card py-12 md:py-18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2">
                <Badge variant="outline" className="text-xs font-semibold">
                  Gresik Inovasi Kompetisi (GIK) 2026
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  Transparansi &amp; Akuntabilitas
                </Badge>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
                Sistem Pemantauan &amp; Kolaborasi CSR Kabupaten Gresik
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Menghubungkan Pemerintah Kabupaten Gresik, pelaku industri, dan masyarakat dalam satu ekosistem pelaporan berbasis bukti (*evidence-based*), pemantauan kepatuhan, serta pencocokan kebutuhan bantuan yang tepat sasaran.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="#peta" className={buttonVariants({ size: "lg" })}>
                  Jelajahi Peta Sebaran
                </Link>
                <Link href="#leaderboard" className={buttonVariants({ variant: "outline", size: "lg" })}>
                  Lihat Leaderboard Perusahaan
                </Link>
                <Link href="/login" className={buttonVariants({ variant: "ghost", size: "lg" })}>
                  Masuk ke Portal
                </Link>
              </div>

              <div className="text-xs text-muted-foreground pt-2">
                Landasan Hukum: <strong>UU No. 40 Tahun 2007 Pasal 74</strong> &amp; <strong>PP No. 47 Tahun 2012</strong>.
              </div>
            </div>
          </div>
        </section>

        <section className="py-8 border-b border-border bg-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-border shadow-xs">
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs font-semibold uppercase tracking-wider">
                    Total Dana CSR Terverifikasi
                  </CardDescription>
                  <CardTitle className="text-2xl font-bold text-foreground">
                    Rp 18,75 M
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  Akumulasi realisasi program dengan bukti valid
                </CardContent>
              </Card>

              <Card className="border-border shadow-xs">
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs font-semibold uppercase tracking-wider">
                    Program CSR Terealisasi
                  </CardDescription>
                  <CardTitle className="text-2xl font-bold text-foreground">
                    164 Program
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  Tervalidasi di bidang pendidikan, UMKM, dan lingkungan
                </CardContent>
              </Card>

              <Card className="border-border shadow-xs">
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs font-semibold uppercase tracking-wider">
                    Perusahaan Melapor
                  </CardDescription>
                  <CardTitle className="text-2xl font-bold text-foreground">
                    46 Industri
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  Dari kawasan KIG, JIIPE, BUMN, dan manufaktur swasta
                </CardContent>
              </Card>

              <Card className="border-border shadow-xs">
                <CardHeader className="pb-2">
                  <CardDescription className="text-xs font-semibold uppercase tracking-wider">
                    Wilayah Terjangkau
                  </CardDescription>
                  <CardTitle className="text-2xl font-bold text-foreground">
                    16 / 18 Kecamatan
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  Tercakup dalam peta persebaran CSR Kabupaten Gresik
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="peta" className="py-12 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Peta Sebaran Realisasi CSR Kabupaten Gresik
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Visualisasi spasial titik penyaluran bantuan CSR untuk memantau pemerataan program antar-kecamatan dan menghindari tumpang tindih alokasi.
              </p>
            </div>

            <CsrMap />
          </div>
        </section>

        <section id="leaderboard" className="py-12 border-b border-border bg-muted/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Leaderboard Kepatuhan &amp; Kontribusi
                  </h2>
                  <Badge variant="outline" className="text-xs">
                    Transparansi Publik
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Sistem pemeringkatan adil yang memisahkan metrik nominal kontribusi dan frekuensi keaktifan agar perusahaan skala menengah tetap memperoleh apresiasi yang setara.
                </p>
              </div>

              <Link href="/login" className={buttonVariants({ variant: "outline", size: "sm" })}>
                Masuk untuk Rekap Lengkap
              </Link>
            </div>

            <Tabs defaultValue="nominal" className="w-full">
              <TabsList className="mb-4">
                <TabsTrigger value="nominal">Berdasarkan Total Nominal Terbesar</TabsTrigger>
                <TabsTrigger value="frekuensi">Berdasarkan Frekuensi Terbanyak</TabsTrigger>
              </TabsList>

              <TabsContent value="nominal">
                <Card className="border-border shadow-xs">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-bold">
                      Peringkat Berdasarkan Nilai Kontribusi Dana Terverifikasi
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Menampilkan perusahaan dengan kontribusi anggaran program CSR terbesar di Kabupaten Gresik.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-16">Peringkat</TableHead>
                          <TableHead>Nama Perusahaan</TableHead>
                          <TableHead>Sektor Industri</TableHead>
                          <TableHead>Total Program</TableHead>
                          <TableHead>Total Kontribusi</TableHead>
                          <TableHead className="text-right">Lencana Penghargaan</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {LEADERBOARD_NOMINAL.map((item) => (
                          <TableRow key={item.rank}>
                            <TableCell className="font-bold text-center">
                              #{item.rank}
                            </TableCell>
                            <TableCell className="font-semibold text-foreground">
                              {item.nama}
                            </TableCell>
                            <TableCell className="text-muted-foreground text-xs">
                              {item.sektor}
                            </TableCell>
                            <TableCell>{item.program} Program</TableCell>
                            <TableCell className="font-bold text-foreground">
                              {item.nominal}
                            </TableCell>
                            <TableCell className="text-right">
                              <Badge variant="secondary" className="text-xs">
                                {item.badge}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="frekuensi">
                <Card className="border-border shadow-xs">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-bold">
                      Peringkat Berdasarkan Frekuensi / Keaktifan Kegiatan
                    </CardTitle>
                    <CardDescription className="text-xs">
                      Mengapresiasi perusahaan yang rutin dan konsisten menyalurkan bantuan secara berkala kepada masyarakat.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-16">Peringkat</TableHead>
                          <TableHead>Nama Perusahaan</TableHead>
                          <TableHead>Sektor Industri</TableHead>
                          <TableHead>Frekuensi Bantuan</TableHead>
                          <TableHead>Total Kontribusi</TableHead>
                          <TableHead className="text-right">Lencana Penghargaan</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {LEADERBOARD_FREKUENSI.map((item) => (
                          <TableRow key={item.rank}>
                            <TableCell className="font-bold text-center">
                              #{item.rank}
                            </TableCell>
                            <TableCell className="font-semibold text-foreground">
                              {item.nama}
                            </TableCell>
                            <TableCell className="text-muted-foreground text-xs">
                              {item.sektor}
                            </TableCell>
                            <TableCell className="font-semibold text-foreground">
                              {item.frekuensi}
                            </TableCell>
                            <TableCell>{item.nominal}</TableCell>
                            <TableCell className="text-right">
                              <Badge variant="secondary" className="text-xs">
                                {item.badge}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section id="laporan" className="py-12 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Laporan Realisasi CSR Tervalidasi Terbaru
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Aktivitas program CSR yang telah melewati proses verifikasi bukti fisik dan persetujuan resmi Pemerintah Kabupaten Gresik.
                </p>
              </div>

              <Link href="/login" className={buttonVariants({ variant: "outline", size: "sm" })}>
                Semua Laporan &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {RECENT_REPORTS.map((report) => (
                <Card key={report.id} className="border-border shadow-xs flex flex-col justify-between">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {report.kategori}
                      </Badge>
                      <Badge variant="outline" className="text-[10px] text-emerald-600 border-emerald-300 dark:text-emerald-400">
                        Terverifikasi
                      </Badge>
                    </div>
                    <CardTitle className="text-base font-bold line-clamp-2">
                      {report.namaProgram}
                    </CardTitle>
                    <CardDescription className="text-xs font-medium text-foreground/80">
                      {report.perusahaan}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="text-xs space-y-1.5 text-muted-foreground pb-4">
                    <div className="flex justify-between">
                      <span>Lokasi:</span>
                      <strong className="text-foreground">{report.kecamatan}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Nilai Kontribusi:</span>
                      <strong className="text-foreground font-semibold">{report.nominal}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Tanggal Realisasi:</span>
                      <span>{report.tanggal}</span>
                    </div>
                    <div className="pt-2 border-t border-border text-[11px] text-muted-foreground/80">
                      Dokumen: {report.bukti}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="matching" className="py-12 border-b border-border bg-muted/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Bursa Kemitraan: Kebutuhan &amp; Tawaran CSR
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Pencocokan dua arah (*two-way matching*) antara pengajuan kebutuhan nyata dari desa dengan alokasi anggaran program yang dibuka perusahaan.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-foreground">
                    Kebutuhan Terbuka (Pengajuan Desa / Warga)
                  </h3>
                  <Badge variant="outline" className="text-xs">
                    Mencari Mitra
                  </Badge>
                </div>

                <div className="space-y-3">
                  {OPEN_NEEDS.map((need) => (
                    <Card key={need.id} className="border-border shadow-xs">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="secondary" className="text-[10px]">
                            {need.kategori}
                          </Badge>
                          <span className="text-xs font-bold text-foreground">
                            Est. {need.estimasi}
                          </span>
                        </div>
                        <CardTitle className="text-sm font-bold mt-1">
                          {need.judul}
                        </CardTitle>
                        <CardDescription className="text-xs">
                          {need.pemohon} &bull; {need.kecamatan}
                        </CardDescription>
                      </CardHeader>
                      <CardFooter className="pt-0 flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Target: {need.penerima}</span>
                        <Link href="/login" className={buttonVariants({ size: "xs", variant: "outline" })}>
                          Danai Kebutuhan
                        </Link>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-foreground">
                    Tawaran Program Terbuka (Dari Perusahaan)
                  </h3>
                  <Badge variant="outline" className="text-xs">
                    Membuka Pendaftaran
                  </Badge>
                </div>

                <div className="space-y-3">
                  {OPEN_OFFERS.map((offer) => (
                    <Card key={offer.id} className="border-border shadow-xs">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="secondary" className="text-[10px]">
                            {offer.kategori}
                          </Badge>
                          <span className="text-xs font-bold text-foreground">
                            {offer.kuota}
                          </span>
                        </div>
                        <CardTitle className="text-sm font-bold mt-1">
                          {offer.judul}
                        </CardTitle>
                        <CardDescription className="text-xs">
                          {offer.perusahaan}
                        </CardDescription>
                      </CardHeader>
                      <CardFooter className="pt-0 flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Cakupan: {offer.cakupan}</span>
                        <Link href="/login" className={buttonVariants({ size: "xs", variant: "outline" })}>
                          Ajukan Proposal
                        </Link>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="alur" className="py-12 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Alur Kerja Ekosistem CSR Tiga Pihak
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Prinsip kerja transparan yang menghubungkan masyarakat, pelaku industri, dan pengawasan pemerintah.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-border shadow-xs">
                <CardHeader>
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm mb-2">
                    1
                  </div>
                  <CardTitle className="text-base font-bold">
                    Masyarakat &amp; Desa
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Pengajuan Kebutuhan Nyata
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground leading-relaxed">
                  Pemerintah desa atau perwakilan komunitas mengajukan kebutuhan fasilitas, bantuan pendidikan, atau permodalan usaha langsung melalui formulir terstruktur.
                </CardContent>
              </Card>

              <Card className="border-border shadow-xs">
                <CardHeader>
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm mb-2">
                    2
                  </div>
                  <CardTitle className="text-base font-bold">
                    Perusahaan / Industri
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Penyaluran &amp; Unggah Bukti
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground leading-relaxed">
                  Perusahaan mendanai program yang sesuai, menyalurkan bantuan langsung ke penerima manfaat, dan melaporkan bukti kuitansi serta dokumentasi lapangan.
                </CardContent>
              </Card>

              <Card className="border-border shadow-xs">
                <CardHeader>
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm mb-2">
                    3
                  </div>
                  <CardTitle className="text-base font-bold">
                    Pemerintah Daerah
                  </CardTitle>
                  <CardDescription className="text-xs">
                    Verifikasi &amp; Pemantauan Kepatuhan
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground leading-relaxed">
                  BAPPEDA / Dinas Pemkab Gresik memvalidasi keaslian dokumen laporan sebelum ditampilkan di leaderboard dan peta sebaran publik.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Wujudkan Transparansi &amp; Pemerataan CSR di Kabupaten Gresik
            </h2>
            <p className="max-w-2xl mx-auto text-sm text-muted-foreground">
              Daftarkan perusahaan Anda untuk mendapatkan rekognisi resmi, atau ajukan kebutuhan pembangunan desa Anda melalui platform CSRnect.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="/register" className={buttonVariants({ size: "lg" })}>
                Daftar Akun Baru
              </Link>
              <Link href="/login" className={buttonVariants({ variant: "outline", size: "lg" })}>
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
