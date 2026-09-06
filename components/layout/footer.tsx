import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 text-foreground">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight">
                CSR<span className="text-primary">nect</span>
              </span>
              <Badge variant="secondary" className="text-[10px]">
                GIK 2026
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              Platform perantara pencatatan, validasi bukti, dan pemantauan
              realisasi Corporate Social Responsibility (CSR) di Kabupaten
              Gresik secara transparan dan akuntabel.
            </p>
            <div className="text-xs text-muted-foreground/80 space-y-1 pt-1">
              <div>
                Landasan Regulasi:{" "}
                <strong>UU No. 40 Tahun 2007 (Pasal 74)</strong> &amp;{" "}
                <strong>PP No. 47 Tahun 2012</strong>.
              </div>
              <div>
                Pengembang:{" "}
                <strong>
                  Universitas Internasional Semen Indonesia (UISI)
                </strong>
                , Gresik.
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold tracking-wider uppercase">
              Menu Layanan
            </h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/#peta"
                  className="inline-flex py-1 hover:text-foreground transition-colors"
                >
                  Peta Sebaran CSR
                </Link>
              </li>
              <li>
                <Link
                  href="/#leaderboard"
                  className="inline-flex py-1 hover:text-foreground transition-colors"
                >
                  Leaderboard Kepatuhan
                </Link>
              </li>
              <li>
                <Link
                  href="/#laporan"
                  className="inline-flex py-1 hover:text-foreground transition-colors"
                >
                  Laporan Terverifikasi
                </Link>
              </li>
              <li>
                <Link
                  href="/#matching"
                  className="inline-flex py-1 hover:text-foreground transition-colors"
                >
                  Bursa Kebutuhan &amp; Tawaran
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold tracking-wider uppercase">
              Akses Pengguna
            </h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/login"
                  className="inline-flex py-1 hover:text-foreground transition-colors"
                >
                  Masuk Akun Perusahaan
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="hover:text-foreground transition-colors"
                >
                  Masuk Akun Pemerintah
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="hover:text-foreground transition-colors"
                >
                  Masuk Akun Desa / Warga
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="hover:text-foreground transition-colors"
                >
                  Pendaftaran Kemitraan Baru
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 text-xs leading-relaxed text-muted-foreground sm:p-5">
          <strong>Pemberitahuan Transparansi:</strong> CSRnect secara tegas
          tidak menampung ataupun mengelola dana CSR pihak ketiga (bukan
          rekening perantara). Penyaluran bantuan tetap dilakukan secara
          langsung dari pihak perusahaan kepada pihak penerima manfaat
          (desa/masyarakat/instansi). Platform ini berfungsi murni sebagai
          sistem pelaporan, validasi bukti fisik, dan pencocokan kebutuhan.
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>
            &copy; {new Date().getFullYear()} CSRnect Gresik. Inovasi Kategori
            Umum - Gresik Inovasi Kompetisi (GIK).
          </div>
          <div className="flex items-center gap-4">
            <span>Kabupaten Gresik, Jawa Timur</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
