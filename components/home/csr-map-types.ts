export interface CsrPoint {
  id: string;
  namaProgram: string;
  perusahaan: string;
  kecamatan: string;
  kategori: string;
  nominal: string;
  lat: number;
  lng: number;
  tanggal: string;
  status: "Terverifikasi";
  locationSource: "exact" | "district";
}

/** Titik tengah kecamatan dipakai hanya ketika laporan belum memiliki koordinat lokasi. */
export const GRESIK_DISTRICT_CENTERS: Record<
  string,
  { lat: number; lng: number }
> = {
  Balongpanggang: { lat: -7.321, lng: 112.442 },
  Benjeng: { lat: -7.235, lng: 112.501 },
  Bungah: { lat: -7.024, lng: 112.572 },
  Cerme: { lat: -7.223, lng: 112.555 },
  Driyorejo: { lat: -7.368, lng: 112.625 },
  Duduksampeyan: { lat: -7.179, lng: 112.486 },
  Dukun: { lat: -6.957, lng: 112.563 },
  "Gresik Kota": { lat: -7.156, lng: 112.656 },
  Kedamean: { lat: -7.287, lng: 112.576 },
  Kebomas: { lat: -7.168, lng: 112.624 },
  Manyar: { lat: -7.112, lng: 112.593 },
  Menganti: { lat: -7.263, lng: 112.584 },
  Panceng: { lat: -6.978, lng: 112.516 },
  "Sangkapura (Bawean)": { lat: -5.773, lng: 112.657 },
  Sidayu: { lat: -6.982, lng: 112.589 },
  "Tambak (Bawean)": { lat: -5.694, lng: 112.67 },
  Ujungpangkah: { lat: -6.915, lng: 112.544 },
  Wringinanom: { lat: -7.353, lng: 112.529 },
};

export const CSR_CATEGORIES = [
  "Pendidikan",
  "Lingkungan",
  "UMKM & Ekonomi",
  "Infrastruktur & Fasilitas",
  "Kesehatan",
] as const;
