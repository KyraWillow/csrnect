export interface CsrPoint {
  id: string;
  namaProgram: string;
  perusahaan: string;
  kecamatan: string;
  kategori: "Pendidikan" | "Lingkungan" | "UMKM & Ekonomi" | "Infrastruktur & Fasilitas" | "Kesehatan";
  nominal: string;
  lat: number;
  lng: number;
  tanggal: string;
  status: "Terverifikasi";
}

export const SAMPLE_CSR_POINTS: CsrPoint[] = [
  {
    id: "1",
    namaProgram: "Pemberdayaan UMKM Pesisir & Bantuan Alat Pengering Ikan",
    perusahaan: "PT Petrokimia Gresik",
    kecamatan: "Ujungpangkah",
    kategori: "UMKM & Ekonomi",
    nominal: "Rp 350.000.000",
    lat: -6.9155,
    lng: 112.5442,
    tanggal: "18 Februari 2026",
    status: "Terverifikasi",
  },
  {
    id: "2",
    namaProgram: "Rehabilitasi Mangrove & Konservasi Kawasan Pantai Manyar",
    perusahaan: "PT Berkah Manyar Sejahtera (JIIPE)",
    kecamatan: "Manyar",
    kategori: "Lingkungan",
    nominal: "Rp 620.000.000",
    lat: -7.1124,
    lng: 112.5932,
    tanggal: "02 Maret 2026",
    status: "Terverifikasi",
  },
  {
    id: "3",
    namaProgram: "Beasiswa Pendidikan Vokasi Industri untuk Pemuda Desa",
    perusahaan: "PT Semen Indonesia (Persero) Tbk",
    kecamatan: "Kebomas",
    kategori: "Pendidikan",
    nominal: "Rp 850.000.000",
    lat: -7.1685,
    lng: 112.6241,
    tanggal: "24 Januari 2026",
    status: "Terverifikasi",
  },
  {
    id: "4",
    namaProgram: "Penyediaan Pipanisasi Air Bersih & Sanitasi Warga",
    perusahaan: "PT Smelting",
    kecamatan: "Gresik Kota",
    kategori: "Infrastruktur & Fasilitas",
    nominal: "Rp 420.000.000",
    lat: -7.1561,
    lng: 112.6565,
    tanggal: "12 Februari 2026",
    status: "Terverifikasi",
  },
  {
    id: "5",
    namaProgram: "Pelatihan Kewirausahaan & Modal Usaha Bengkel Las",
    perusahaan: "PT Wilmar Nabati Indonesia",
    kecamatan: "Driyorejo",
    kategori: "UMKM & Ekonomi",
    nominal: "Rp 280.000.000",
    lat: -7.3481,
    lng: 112.6253,
    tanggal: "05 Februari 2026",
    status: "Terverifikasi",
  },
  {
    id: "6",
    namaProgram: "Renovasi Gedung PAUD & Bantuan Sarana Belajar",
    perusahaan: "PT Varia Usaha",
    kecamatan: "Bungah",
    kategori: "Pendidikan",
    nominal: "Rp 175.000.000",
    lat: -7.0392,
    lng: 112.5645,
    tanggal: "28 Januari 2026",
    status: "Terverifikasi",
  },
  {
    id: "7",
    namaProgram: "Pembangunan Pos Kesehatan Desa & Bantuan Alat Medis",
    perusahaan: "PT Maspion Industrial Estate",
    kecamatan: "Menganti",
    kategori: "Kesehatan",
    nominal: "Rp 310.000.000",
    lat: -7.2625,
    lng: 112.5842,
    tanggal: "15 Februari 2026",
    status: "Terverifikasi",
  },
];
