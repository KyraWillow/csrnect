"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/database.types";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const KATEGORI_OPTIONS = [
  "Pendidikan",
  "Lingkungan",
  "UMKM & Ekonomi",
  "Infrastruktur & Fasilitas",
  "Kesehatan",
];

const KECAMATAN_GRESIK = [
  "Manyar",
  "Kebomas",
  "Gresik Kota",
  "Driyorejo",
  "Bungah",
  "Ujungpangkah",
  "Sidayu",
  "Cerme",
  "Menganti",
  "Duduksampeyan",
  "Kedamean",
  "Wringinanom",
  "Benjeng",
  "Balongpanggang",
  "Panceng",
  "Dukun",
  "Sangkapura (Bawean)",
  "Tambak (Bawean)",
];

export default function LaporCsrPage() {
  const router = useRouter();
  const supabase = createClient();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [judulKegiatan, setJudulKegiatan] = useState("");
  const [kategori, setKategori] = useState("Pendidikan");
  const [jenisBantuan, setJenisBantuan] = useState("finansial");
  const [nominal, setNominal] = useState("");
  const [nonFinansialDesc, setNonFinansialDesc] = useState("");
  const [kecamatan, setKecamatan] = useState("Manyar");
  const [alamatLokasi, setAlamatLokasi] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [penerimaManfaat, setPenerimaManfaat] = useState("");
  const [tanggalKegiatan, setTanggalKegiatan] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [deskripsi, setDeskripsi] = useState("");

  const [tipeEvidence, setTipeEvidence] = useState("foto");
  const [evidenceUrl, setEvidenceUrl] = useState("");
  const [evidenceDesc, setEvidenceDesc] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setError("Sesi akun Anda telah berakhir. Silakan masuk kembali.");
        setLoading(false);
        return;
      }

      let companyId: string | null = null;
      const { data: company } = await supabase
        .from("companies")
        .select("id")
        .eq("profile_id", user.id)
        .maybeSingle();

      if (company) {
        companyId = company.id;
      } else {
        const { data: newCompany, error: createCompanyErr } = await supabase
          .from("companies")
          .insert({
            profile_id: user.id,
            nama_perusahaan:
              user.user_metadata?.full_name || "Perusahaan Industri",
            kecamatan: kecamatan,
          })
          .select("id")
          .single();

        if (createCompanyErr) {
          throw new Error(
            "Gagal menginisialisasi profil perusahaan: " +
              createCompanyErr.message,
          );
        }
        companyId = newCompany.id;
      }

      if (!companyId) {
        throw new Error("Gagal mendapatkan ID perusahaan.");
      }

      const nominalNumber = parseFloat(nominal.replace(/[^0-9]/g, "")) || 0;

      const { data: report, error: reportErr } = await supabase
        .from("csr_reports")
        .insert({
          company_id: companyId,
          judul: judulKegiatan.trim(),
          kategori: kategori,
          deskripsi: deskripsi.trim(),
          nominal: nominalNumber,
          is_non_finansial: jenisBantuan === "non_finansial",
          penerima_manfaat: penerimaManfaat.trim(),
          lokasi_kecamatan: kecamatan,
          lokasi_desa: alamatLokasi.trim(),
          lat: latitude.trim() ? Number(latitude) : null,
          lng: longitude.trim() ? Number(longitude) : null,
          tanggal_pelaksanaan: tanggalKegiatan,
        })
        .select("id")
        .single();

      if (reportErr) {
        throw new Error("Gagal menyimpan laporan CSR: " + reportErr.message);
      }

      if (evidenceUrl.trim() && report) {
        await supabase.from("evidence_files").insert({
          report_id: report.id,
          file_url: evidenceUrl.trim(),
          file_type:
            tipeEvidence as Database["public"]["Enums"]["evidence_type"],
        });
      }

      setSuccess(true);
      setTimeout(() => {
        router.push("/perusahaan/riwayat");
      }, 1500);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan sistem saat menyimpan laporan.";
      setError(msg);
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Formulir Pelaporan Program CSR
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Laporkan kontribusi program CSR perusahaan untuk diverifikasi oleh
            BAPPEDA Kabupaten Gresik.
          </p>
        </div>

        <Link
          href="/perusahaan"
          className="text-xs font-semibold text-muted-foreground hover:text-foreground self-start sm:self-auto"
        >
          &larr; Kembali ke Dashboard
        </Link>
      </div>

      <Card className="border-border shadow-xs bg-card">
        <CardHeader>
          <CardTitle className="text-lg font-bold">
            Rincian Laporan Program
          </CardTitle>
          <CardDescription className="text-xs">
            Pastikan data diisi sesuai dokumen riil pelaksanaan di lapangan.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-5">
            {success && (
              <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-medium dark:bg-emerald-950/40 dark:text-emerald-200 dark:border-emerald-800">
                Laporan berhasil dikirim dan kini berstatus{" "}
                <strong>Menunggu Verifikasi Pemerintah</strong>. Mengalihkan ke
                riwayat...
              </div>
            )}

            {error && (
              <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm font-medium">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="judulKegiatan">
                Nama Program / Judul Kegiatan{" "}
                <span className="text-destructive">*</span>
              </Label>
              <Input
                id="judulKegiatan"
                name="judulKegiatan"
                required
                value={judulKegiatan}
                onChange={(e) => setJudulKegiatan(e.target.value)}
                placeholder="Contoh: Bantuan Beasiswa Vokasi Industri untuk Pemuda Desa"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="kategori">
                  Kategori CSR <span className="text-destructive">*</span>
                </Label>
                <select
                  id="kategori"
                  name="kategori"
                  value={kategori}
                  onChange={(e) => setKategori(e.target.value)}
                  className="w-full h-9 rounded-3xl border border-border bg-card px-3 py-1 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
                >
                  {KATEGORI_OPTIONS.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="jenisBantuan">
                  Bentuk Kontribusi <span className="text-destructive">*</span>
                </Label>
                <select
                  id="jenisBantuan"
                  name="jenisBantuan"
                  value={jenisBantuan}
                  onChange={(e) => setJenisBantuan(e.target.value)}
                  className="w-full h-9 rounded-3xl border border-border bg-card px-3 py-1 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
                >
                  <option value="finansial">Finansial / Anggaran Dana</option>
                  <option value="non_finansial">
                    Non-Finansial / Barang &amp; Sarana Fisik
                  </option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nominal">
                  Nilai Bantuan / Estimasi Anggaran (Rp){" "}
                  <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="nominal"
                  name="nominal"
                  type="text"
                  required
                  value={nominal}
                  onChange={(e) => setNominal(e.target.value)}
                  placeholder="Contoh: 150000000"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tanggalKegiatan">
                  Tanggal Realisasi <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="tanggalKegiatan"
                  name="tanggalKegiatan"
                  type="date"
                  required
                  value={tanggalKegiatan}
                  onChange={(e) => setTanggalKegiatan(e.target.value)}
                />
              </div>
            </div>

            {jenisBantuan === "non_finansial" && (
              <div className="space-y-2">
                <Label htmlFor="nonFinansialDesc">
                  Rincian Bantuan Barang / Jasa Fisik{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="nonFinansialDesc"
                  name="nonFinansialDesc"
                  required={jenisBantuan === "non_finansial"}
                  value={nonFinansialDesc}
                  onChange={(e) => setNonFinansialDesc(e.target.value)}
                  placeholder="Contoh: 2.000 bibit mangrove, 5 set alat pengering ikan bertenaga surya"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="kecamatan">
                  Kecamatan Target di Kab. Gresik{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <select
                  id="kecamatan"
                  name="kecamatan"
                  value={kecamatan}
                  onChange={(e) => setKecamatan(e.target.value)}
                  className="w-full h-9 rounded-3xl border border-border bg-card px-3 py-1 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
                >
                  {KECAMATAN_GRESIK.map((kec) => (
                    <option key={kec} value={kec}>
                      Kec. {kec}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="penerimaManfaat">
                  Penerima Manfaat <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="penerimaManfaat"
                  name="penerimaManfaat"
                  required
                  value={penerimaManfaat}
                  onChange={(e) => setPenerimaManfaat(e.target.value)}
                  placeholder="Contoh: 400 Warga Desa Manyar Sidorukun"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="alamatLokasi">
                Alamat Spesifik / Lokasi Pelaksanaan Lapangan
              </Label>
              <Input
                id="alamatLokasi"
                name="alamatLokasi"
                value={alamatLokasi}
                onChange={(e) => setAlamatLokasi(e.target.value)}
                placeholder="Contoh: Dusun Karangrejo RT 02 RW 04, Desa Manyar Rejo"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="latitude">Latitude Lokasi (opsional)</Label>
                <Input
                  id="latitude"
                  name="latitude"
                  type="number"
                  step="any"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  placeholder="Contoh: -7.1124"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="longitude">Longitude Lokasi (opsional)</Label>
                <Input
                  id="longitude"
                  name="longitude"
                  type="number"
                  step="any"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  placeholder="Contoh: 112.5932"
                />
              </div>
            </div>

            <p className="text-xs text-muted-foreground -mt-2">
              Isi koordinat lokasi pelaksanaan agar titik program tampil presisi
              pada peta sebaran. Jika dikosongkan, peta akan memakai titik
              perkiraan kecamatan.
            </p>

            <div className="space-y-2">
              <Label htmlFor="deskripsi">
                Deskripsi Program &amp; Dampak yang Dihasilkan
              </Label>
              <Textarea
                id="deskripsi"
                name="deskripsi"
                rows={3}
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                placeholder="Jelaskan latar belakang program, bentuk kegiatan, serta hasil/dampak nyata bagi masyarakat setempat."
              />
            </div>

            <div className="p-4 rounded-xl border border-border bg-muted/30 space-y-4">
              <div className="space-y-1">
                <div className="font-bold text-sm text-foreground">
                  Unggah Dokumen Bukti Fisik (*Evidence-Based Verification*)
                </div>
                <p className="text-xs text-muted-foreground">
                  Lampirkan tautan atau berkas bukti foto lapangan, kuitansi,
                  atau berita acara serah terima sebagai syarat validasi Pemkab.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tipeEvidence">Jenis Dokumen Bukti</Label>
                  <select
                    id="tipeEvidence"
                    name="tipeEvidence"
                    value={tipeEvidence}
                    onChange={(e) => setTipeEvidence(e.target.value)}
                    className="w-full h-9 rounded-3xl border border-border bg-card px-3 py-1 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
                  >
                    <option value="foto">
                      Foto Dokumentasi Kegiatan Lapangan
                    </option>
                    <option value="kuitansi">
                      Kuitansi / Bukti Pembayaran
                    </option>
                    <option value="bukti_transfer">
                      Bukti Transfer Bank Resmi
                    </option>
                    <option value="surat_rekomendasi">
                      Berita Acara / Surat Rekomendasi Desa
                    </option>
                    <option value="lainnya">Dokumen Lainnya</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="evidenceUrl">
                    Tautan / Nama Berkas Bukti
                  </Label>
                  <Input
                    id="evidenceUrl"
                    name="evidenceUrl"
                    value={evidenceUrl}
                    onChange={(e) => setEvidenceUrl(e.target.value)}
                    placeholder="https://drive.google.com/... atau nama file dokumen"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="evidenceDesc">Keterangan Tambahan Berkas</Label>
                <Input
                  id="evidenceDesc"
                  name="evidenceDesc"
                  value={evidenceDesc}
                  onChange={(e) => setEvidenceDesc(e.target.value)}
                  placeholder="Contoh: Berita acara serah terima ditandatangani Kepala Desa dan foto peresmian"
                />
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col items-stretch gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Laporan yang dikirim akan direview secara berkala oleh tim
              verifikator daerah.
            </p>

            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/perusahaan")}
                disabled={loading}
                className="w-full sm:w-auto"
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto"
              >
                {loading ? "Menyimpan Laporan..." : "Kirim Laporan CSR"}
              </Button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
