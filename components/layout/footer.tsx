import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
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
              Platform perantara pencatatan, validasi bukti, dan pemantauan realisasi Corporate Social Responsibility (CSR) di Kabupaten Gresik secara transparan dan akuntabel.
            </p>
            <div className="text-xs text-muted-foreground/80 space-y-1 pt-1">
              <div>Landasan Regulasi: <strong>UU No. 40 Tahun 2007 (Pasal 74)</strong> &amp; <strong>PP No. 47 Tahun 2012</strong>.</div>
              <div>Pengembang: <strong>Universitas Internasional Semen Indonesia (UISI)</strong>, Gresik.</div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold tracking-wider uppercase">Menu Layanan</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#peta" className="hover:text-foreground transition-colors">
                  Peta Sebaran CSR
                </Link>
              </li>
              <li>
                <Link href="#leaderboard" className="hover:text-foreground transition-colors">
                  Leaderboard Kepatuhan
                </Link>
              </li>
              <li>
                <Link href="#laporan" className="hover:text-foreground transition-colors">
                  Laporan Terverifikasi
                </Link>
              </li>
              <li>
                <Link href="#matching" className="hover:text-foreground transition-colors">
                  Bursa Kebutuhan &amp; Tawaran
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold tracking-wider uppercase">Akses Pengguna</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/login" className="hover:text-foreground transition-colors">
                  Masuk Akun Perusahaan
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-foreground transition-colors">
                  Masuk Akun Pemerintah
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-foreground transition-colors">
                  Masuk Akun Desa / Warga
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-foreground transition-colors">
                  Pendaftaran Kemitraan Baru
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card text-xs text-muted-foreground leading-relaxed">
          <strong>Pemberitahuan Transparansi:</strong> CSRnect secara tegas tidak menampung ataupun mengelola dana CSR pihak ketiga (bukan rekening perantara). Penyaluran bantuan tetap dilakukan secara langsung dari pihak perusahaan kepada pihak penerima manfaat (desa/masyarakat/instansi). Platform ini berfungsi murni sebagai sistem pelaporan, validasi bukti fisik, dan pencocokan kebutuhan.
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-3">
          <div>
            &copy; {new Date().getFullYear()} CSRnect Gresik. Inovasi Kategori Umum - Gresik Inovasi Kompetisi (GIK).
          </div>
          <div className="flex items-center gap-4">
            <span>Kabupaten Gresik, Jawa Timur</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
