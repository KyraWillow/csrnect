"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/database.types";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

type Request = Database["public"]["Tables"]["csr_requests"]["Row"];
type Application = Database["public"]["Tables"]["applications"]["Row"];

function formatCurrency(value: number | null) {
  if (value === null) return "Anggaran belum dicantumkan";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export default function BursaKebutuhanPage() {
  const supabase = useMemo(() => createClient(), []);
  const [userId, setUserId] = useState<string | null>(null);
  const [hasCompany, setHasCompany] = useState(false);
  const [requests, setRequests] = useState<Request[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedKecamatan, setSelectedKecamatan] = useState("Semua");
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [applyingRequestId, setApplyingRequestId] = useState<string | null>(
    null,
  );

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();
    if (userError || !user) {
      setLoadError(
        userError?.message ?? "Sesi akun berakhir. Silakan masuk kembali.",
      );
      setIsLoading(false);
      return;
    }
    setUserId(user.id);

    const [companyResult, requestsResult, applicationsResult] =
      await Promise.all([
        supabase
          .from("companies")
          .select("id")
          .eq("profile_id", user.id)
          .maybeSingle(),
        supabase
          .from("csr_requests")
          .select("*")
          .eq("tipe", "kebutuhan")
          .eq("status", "open")
          .order("created_at", { ascending: false }),
        supabase
          .from("applications")
          .select("*")
          .eq("applicant_id", user.id)
          .order("created_at", { ascending: false }),
      ]);
    if (
      companyResult.error ||
      requestsResult.error ||
      applicationsResult.error
    ) {
      setLoadError(
        companyResult.error?.message ??
          requestsResult.error?.message ??
          applicationsResult.error?.message ??
          "Data belum dapat dimuat.",
      );
    } else {
      setHasCompany(Boolean(companyResult.data));
      setRequests(requestsResult.data);
      setApplications(applicationsResult.data);
    }
    setIsLoading(false);
  }, [supabase]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const categories = useMemo(
    () => [
      "Semua",
      ...Array.from(
        new Set(requests.map((request) => request.kategori)),
      ).sort(),
    ],
    [requests],
  );
  const kecamatan = useMemo(
    () => [
      "Semua",
      ...Array.from(
        new Set(requests.map((request) => request.lokasi_kecamatan)),
      ).sort(),
    ],
    [requests],
  );
  const filteredNeeds = useMemo(
    () =>
      requests.filter(
        (request) =>
          (selectedCategory === "Semua" ||
            request.kategori === selectedCategory) &&
          (selectedKecamatan === "Semua" ||
            request.lokasi_kecamatan === selectedKecamatan),
      ),
    [requests, selectedCategory, selectedKecamatan],
  );
  const applicationsByRequest = useMemo(
    () =>
      new Map(
        applications.map((application) => [
          application.request_id,
          application,
        ]),
      ),
    [applications],
  );

  async function applyToRequest(request: Request) {
    if (!userId || !hasCompany) {
      setActionError(
        "Profil perusahaan belum tersedia. Lengkapi profil atau buat laporan CSR terlebih dahulu.",
      );
      return;
    }
    setApplyingRequestId(request.id);
    setActionError(null);
    const { data, error } = await supabase
      .from("applications")
      .insert({
        request_id: request.id,
        applicant_id: userId,
        pesan: "Perusahaan berminat mendanai proposal ini.",
      })
      .select()
      .single();
    if (error) {
      setActionError(
        error.code === "23505"
          ? "Anda sudah mengajukan pendanaan untuk proposal ini."
          : `Gagal mengajukan pendanaan: ${error.message}`,
      );
    } else {
      setApplications((current) => [data, ...current]);
    }
    setApplyingRequestId(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Bursa Kebutuhan CSR Desa
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Telusuri proposal kebutuhan riil masyarakat dan pemerintah desa di
            Kabupaten Gresik yang membutuhkan pendanaan CSR.
          </p>
        </div>
        <Link
          href="/perusahaan/lapor"
          className={`${buttonVariants({ size: "default" })} w-full sm:w-auto`}
        >
          + Lapor Program Mandiri
        </Link>
      </div>
      {loadError && (
        <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          Gagal memuat bursa kebutuhan: {loadError}
        </p>
      )}
      {actionError && (
        <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          {actionError}
        </p>
      )}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${selectedCategory === category ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-border hover:bg-muted"}`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
          <label
            htmlFor="kecamatan"
            className="text-xs text-muted-foreground whitespace-nowrap"
          >
            Filter Wilayah:
          </label>
          <select
            id="kecamatan"
            value={selectedKecamatan}
            onChange={(event) => setSelectedKecamatan(event.target.value)}
            className="h-8 w-full rounded-lg border border-border bg-background px-2.5 py-1 text-xs outline-none sm:w-auto"
          >
            <option value="Semua">Seluruh Kecamatan</option>
            {kecamatan.slice(1).map((value) => (
              <option key={value} value={value}>
                Kec. {value}
              </option>
            ))}
          </select>
        </div>
      </div>
      {isLoading ? (
        <p className="py-8 text-center text-sm text-muted-foreground">
          Memuat proposal kebutuhan...
        </p>
      ) : filteredNeeds.length === 0 ? (
        <div className="rounded-xl border border-dashed p-8 text-center">
          <p className="font-medium">
            Belum ada proposal kebutuhan yang sesuai.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Coba ubah filter atau periksa kembali nanti.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredNeeds.map((need) => {
            const application = applicationsByRequest.get(need.id);
            return (
              <Card
                key={need.id}
                className="border-border shadow-xs flex flex-col justify-between"
              >
                <CardHeader className="pb-3">
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2 mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {need.kategori}
                    </Badge>
                    <span className="text-xs font-bold text-foreground">
                      Estimasi: {formatCurrency(need.estimasi_anggaran)}
                    </span>
                  </div>
                  <CardTitle className="text-base font-bold">
                    {need.judul}
                  </CardTitle>
                  <CardDescription className="text-xs font-medium text-foreground/80">
                    Diajukan oleh:{" "}
                    {need.lokasi_desa ?? "Desa belum dicantumkan"} • Kec.{" "}
                    {need.lokasi_kecamatan}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground space-y-2 pb-4">
                  <p className="leading-relaxed">{need.deskripsi}</p>
                  <div className="pt-2 border-t border-border flex justify-between text-[11px]">
                    <span>Proposal kebutuhan desa</span>
                    <span>Diajukan: {formatDate(need.created_at)}</span>
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col items-stretch gap-3 border-t border-border pt-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs text-muted-foreground">
                    Status:{" "}
                    <strong>
                      {application
                        ? application.status === "accepted"
                          ? "Pendanaan disetujui"
                          : application.status === "rejected"
                            ? "Pengajuan ditolak"
                            : "Pengajuan terkirim"
                        : "Mencari Mitra"}
                    </strong>
                  </span>
                  <Button
                    size="sm"
                    disabled={
                      Boolean(application) || applyingRequestId === need.id
                    }
                    onClick={() => void applyToRequest(need)}
                    className="w-full sm:w-auto"
                  >
                    {applyingRequestId === need.id
                      ? "Mengirim..."
                      : application
                        ? application.status === "applied"
                          ? "Proposal Terkirim"
                          : application.status === "accepted"
                            ? "Pendanaan Disetujui"
                            : "Pengajuan Ditolak"
                        : "Danai Proposal Ini →"}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
