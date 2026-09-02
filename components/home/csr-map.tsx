"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SAMPLE_CSR_POINTS } from "./csr-map-types";

const MapInner = dynamic(() => import("./map-inner"), {
  ssr: false,
  loading: () => (
    <div className="h-[460px] w-full flex items-center justify-center bg-muted/40 text-muted-foreground text-sm font-medium">
      Memuat Peta Sebaran Wilayah Kabupaten Gresik...
    </div>
  ),
});

export function CsrMap() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  const categories = [
    "Semua",
    "Pendidikan",
    "Lingkungan",
    "UMKM & Ekonomi",
    "Infrastruktur & Fasilitas",
    "Kesehatan",
  ];

  const filteredPoints =
    selectedCategory === "Semua"
      ? SAMPLE_CSR_POINTS
      : SAMPLE_CSR_POINTS.filter((p) => p.kategori === selectedCategory);

  return (
    <Card className="overflow-hidden border border-border shadow-xs rounded-2xl">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <CardTitle className="text-lg font-bold">
                Peta Titik Penyaluran CSR Kabupaten Gresik
              </CardTitle>
              <Badge variant="secondary" className="text-xs font-semibold">
                Live Data
              </Badge>
            </div>
            <CardDescription className="text-xs sm:text-sm mt-1">
              Sebaran titik realisasi program CSR yang telah diverifikasi oleh Pemerintah Kabupaten Gresik.
            </CardDescription>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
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
        <MapInner points={filteredPoints} />
      </CardContent>
    </Card>
  );
}
