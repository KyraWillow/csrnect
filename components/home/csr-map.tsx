"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/database.types";
import {
  CSR_CATEGORIES,
  GRESIK_DISTRICT_CENTERS,
  type CsrPoint,
} from "./csr-map-types";

const MapInner = dynamic(() => import("./map-inner"), {
  ssr: false,
  loading: () => (
    <div className="flex h-80 w-full items-center justify-center bg-muted/40 px-6 text-center text-sm font-medium text-muted-foreground sm:h-115">
      Memuat Peta Sebaran Wilayah Kabupaten Gresik...
    </div>
  ),
});

type Report = Database["public"]["Tables"]["csr_reports"]["Row"];
type Company = Database["public"]["Tables"]["companies"]["Row"];

const formatCurrency = (value: number | null, isNonFinancial: boolean) => {
  if (isNonFinancial) return "Bantuan non-finansial";
  if (value === null) return "Nilai tidak dicantumkan";

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
};

const formatDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
};

function MapMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-80 w-full items-center justify-center p-6 text-center text-sm text-muted-foreground sm:h-115">
      {children}
    </div>
  );
}

export function CsrMap() {
  const supabase = useMemo(() => createClient(), []);
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [points, setPoints] = useState<CsrPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function loadPoints() {
      setIsLoading(true);
      setLoadError(null);

      const { data: reports, error: reportsError } = await supabase
        .from("csr_reports")
        .select(
          "id, company_id, judul, kategori, nominal, is_non_finansial, lat, lng, lokasi_kecamatan, tanggal_pelaksanaan",
        )
        .eq("status", "verified")
        .order("tanggal_pelaksanaan", { ascending: false });

      if (reportsError) {
        if (!cancelled) {
          setLoadError(`Gagal memuat laporan CSR: ${reportsError.message}`);
          setIsLoading(false);
        }
        return;
      }

      const companyIds = [
        ...new Set(reports.map((report) => report.company_id)),
      ];
      let companies: Pick<Company, "id" | "nama_perusahaan">[] = [];

      if (companyIds.length > 0) {
        const { data, error: companiesError } = await supabase
          .from("companies")
          .select("id, nama_perusahaan")
          .in("id", companyIds);

        if (companiesError) {
          if (!cancelled) {
            setLoadError(
              `Gagal memuat data perusahaan: ${companiesError.message}`,
            );
            setIsLoading(false);
          }
          return;
        }

        companies = data;
      }

      if (cancelled) return;

      const companyNames = new Map(
        companies.map((company) => [company.id, company.nama_perusahaan]),
      );
      const mappedPoints = reports.reduce<CsrPoint[]>(
        (
          result,
          report: Pick<
            Report,
            | "id"
            | "company_id"
            | "judul"
            | "kategori"
            | "nominal"
            | "is_non_finansial"
            | "lat"
            | "lng"
            | "lokasi_kecamatan"
            | "tanggal_pelaksanaan"
          >,
        ) => {
          const hasExactCoordinates =
            report.lat !== null && report.lng !== null;
          const districtName = report.lokasi_kecamatan.replace(
            /^Kec\.\s*/i,
            "",
          );
          const districtCenter = GRESIK_DISTRICT_CENTERS[districtName];

          let lat: number;
          let lng: number;
          if (hasExactCoordinates) {
            lat = report.lat as number;
            lng = report.lng as number;
          } else {
            if (!districtCenter) return result;
            lat = districtCenter.lat;
            lng = districtCenter.lng;
          }

          result.push({
            id: report.id,
            namaProgram: report.judul,
            perusahaan:
              companyNames.get(report.company_id) ??
              "Perusahaan tidak ditemukan",
            kecamatan: report.lokasi_kecamatan,
            kategori: report.kategori,
            nominal: formatCurrency(report.nominal, report.is_non_finansial),
            lat,
            lng,
            tanggal: formatDate(report.tanggal_pelaksanaan),
            status: "Terverifikasi",
            locationSource: hasExactCoordinates ? "exact" : "district",
          });
          return result;
        },
        [],
      );

      setPoints(mappedPoints);
      setIsLoading(false);
    }

    void loadPoints();
    return () => {
      cancelled = true;
    };
  }, [reloadKey, supabase]);

  const categories = ["Semua", ...CSR_CATEGORIES];
  const filteredPoints =
    selectedCategory === "Semua"
      ? points
      : points.filter((point) => point.kategori === selectedCategory);

  return (
    <Card className="overflow-hidden border border-border shadow-xs rounded-2xl">
      <CardHeader className="border-b border-border p-4 pb-4 sm:p-6 sm:pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-base font-bold leading-snug sm:text-lg">
                Peta Titik Penyaluran CSR Kabupaten Gresik
              </CardTitle>
              <Badge variant="secondary" className="text-xs font-semibold">
                Live Data
              </Badge>
            </div>
            <CardDescription className="text-xs sm:text-sm mt-1">
              Sebaran titik realisasi program CSR yang telah diverifikasi oleh
              Pemerintah Kabupaten Gresik.
            </CardDescription>
          </div>

          <div className="-mx-1 flex max-w-full gap-1.5 overflow-x-auto px-1 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:p-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:bg-muted"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {isLoading ? (
          <MapMessage>Memuat titik CSR terverifikasi...</MapMessage>
        ) : loadError ? (
          <MapMessage>
            <span className="space-y-3">
              <span className="block text-destructive">{loadError}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setReloadKey((key) => key + 1)}
              >
                Coba lagi
              </Button>
            </span>
          </MapMessage>
        ) : filteredPoints.length === 0 ? (
          <MapMessage>
            {selectedCategory === "Semua"
              ? "Belum ada laporan CSR terverifikasi untuk ditampilkan."
              : `Belum ada titik CSR terverifikasi untuk kategori ${selectedCategory}.`}
          </MapMessage>
        ) : (
          <MapInner points={filteredPoints} />
        )}
      </CardContent>
    </Card>
  );
}
