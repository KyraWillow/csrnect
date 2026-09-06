"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/database.types";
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
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

type Company = Database["public"]["Tables"]["companies"]["Row"];
type Report = Database["public"]["Tables"]["csr_reports"]["Row"];
type CompanyBadge = Database["public"]["Tables"]["badges"]["Row"];
type LeaderboardEntry = Database["public"]["Views"]["leaderboard_view"]["Row"];
type ReportStatus = Database["public"]["Enums"]["report_status"];

function formatCurrency(value: number | null) {
  if (value === null) return "Non-finansial";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function StatusBadge({ status }: { status: ReportStatus }) {
  if (status === "verified") {
    return (
      <Badge
        variant="secondary"
        className="text-xs text-emerald-700 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300"
      >
        Tervalidasi
      </Badge>
    );
  }
  if (status === "pending") {
    return (
      <Badge
        variant="outline"
        className="text-xs text-amber-700 border-amber-300 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-300"
      >
        Menunggu Review
      </Badge>
    );
  }
  return (
    <Badge variant="destructive" className="text-xs">
      Ditolak
    </Badge>
  );
}

export default function PerusahaanDashboardPage() {
  const supabase = useMemo(() => createClient(), []);
  const [company, setCompany] = useState<Company | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [badges, setBadges] = useState<CompanyBadge[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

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

    const { data: companyData, error: companyError } = await supabase
      .from("companies")
      .select("*")
      .eq("profile_id", user.id)
      .maybeSingle();

    if (companyError) {
      setLoadError(companyError.message);
      setIsLoading(false);
      return;
    }

    setCompany(companyData);
    const leaderboardResult = await supabase
      .from("leaderboard_view")
      .select("*");
    if (leaderboardResult.error) {
      setLoadError(leaderboardResult.error.message);
      setIsLoading(false);
      return;
    }

    setLeaderboard(leaderboardResult.data);
    if (!companyData) {
      setReports([]);
      setBadges([]);
      setIsLoading(false);
      return;
    }

    const [reportsResult, badgesResult] = await Promise.all([
      supabase
        .from("csr_reports")
        .select("*")
        .eq("company_id", companyData.id)
        .order("created_at", { ascending: false }),
      supabase
        .from("badges")
        .select("*")
        .eq("company_id", companyData.id)
        .order("awarded_at", { ascending: false }),
    ]);

    if (reportsResult.error || badgesResult.error) {
      setLoadError(
        reportsResult.error?.message ??
          badgesResult.error?.message ??
          "Data belum dapat dimuat.",
      );
    } else {
      setReports(reportsResult.data);
      setBadges(badgesResult.data);
    }
    setIsLoading(false);
  }, [supabase]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const stats = useMemo(() => {
    const verified = reports.filter((report) => report.status === "verified");
    const pending = reports.filter(
      (report) => report.status === "pending",
    ).length;
    return {
      verifiedValue: verified.reduce(
        (total, report) => total + (report.nominal ?? 0),
        0,
      ),
      verifiedCount: verified.length,
      pendingCount: pending,
    };
  }, [reports]);

  const leaderboardRank = useMemo(() => {
    if (!company) return null;
    const sorted = [...leaderboard].sort(
      (a, b) => (b.total_nominal ?? 0) - (a.total_nominal ?? 0),
    );
    const index = sorted.findIndex((entry) => entry.company_id === company.id);
    return index >= 0 ? index + 1 : null;
  }, [company, leaderboard]);

  const compliance = useMemo(() => {
    if (reports.length === 0) return "Belum ada laporan";
    if (reports.some((report) => report.status === "rejected"))
      return "Perlu tindak lanjut";
    return "Tertib & Aktif";
  }, [reports]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Ringkasan Kemitraan CSR
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Pantau realisasi program tanggung jawab sosial, status verifikasi
            pemerintah, dan reputasi perusahaan.
          </p>
        </div>
        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
          <Link
            href="/perusahaan/lapor"
            className={`${buttonVariants({ size: "default" })} w-full sm:w-auto`}
          >
            + Buat Laporan CSR Baru
          </Link>
          <Link
            href="/perusahaan/bursa"
            className={`${buttonVariants({ variant: "outline", size: "default" })} w-full sm:w-auto`}
          >
            Bursa Kebutuhan Desa
          </Link>
        </div>
      </div>

      {loadError && (
        <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          Gagal memuat dashboard: {loadError}
        </p>
      )}
      {!isLoading && !loadError && !company && (
        <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
          Profil perusahaan belum tersedia untuk akun ini.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border shadow-xs">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Total Dana CSR Tervalidasi
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-foreground">
              {isLoading ? "—" : formatCurrency(stats.verifiedValue)}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {isLoading
              ? "Memuat data..."
              : `${stats.verifiedCount} program telah diverifikasi Pemkab`}
          </CardContent>
        </Card>
        <Card className="border-border shadow-xs">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Total Kegiatan Dilaporkan
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-foreground">
              {isLoading ? "—" : `${reports.length} Program`}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {isLoading
              ? "Memuat data..."
              : `${stats.verifiedCount} Disetujui • ${stats.pendingCount} Menunggu Verifikasi`}
          </CardContent>
        </Card>
        <Card className="border-border shadow-xs">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Peringkat Leaderboard
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-foreground">
              {isLoading
                ? "—"
                : leaderboardRank
                  ? `Peringkat #${leaderboardRank}`
                  : "Belum masuk peringkat"}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Kategori Industri Kabupaten Gresik
          </CardContent>
        </Card>
        <Card className="border-border shadow-xs">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-semibold uppercase tracking-wider">
              Status Kepatuhan
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {isLoading ? "—" : compliance}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Berdasarkan status laporan CSR perusahaan
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-border shadow-xs">
            <CardHeader className="flex flex-col gap-3 pb-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-base font-bold">
                  Laporan CSR Terkini
                </CardTitle>
                <CardDescription className="text-xs">
                  Daftar laporan program yang diajukan ke Pemerintah Kabupaten
                  Gresik.
                </CardDescription>
              </div>
              <Link
                href="/perusahaan/riwayat"
                className="text-xs font-semibold text-primary hover:underline"
              >
                Lihat Semua →
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              <Table className="min-w-175">
                <TableHeader>
                  <TableRow>
                    <TableHead>Program</TableHead>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Kecamatan</TableHead>
                    <TableHead>Nominal</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="py-8 text-center text-xs text-muted-foreground"
                      >
                        Memuat laporan...
                      </TableCell>
                    </TableRow>
                  ) : reports.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="py-8 text-center text-xs text-muted-foreground"
                      >
                        Belum ada laporan CSR.
                      </TableCell>
                    </TableRow>
                  ) : (
                    reports.slice(0, 5).map((report) => (
                      <TableRow key={report.id}>
                        <TableCell className="font-medium text-foreground max-w-50 truncate">
                          {report.judul}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {report.kategori}
                        </TableCell>
                        <TableCell className="text-xs">
                          {report.lokasi_kecamatan}
                        </TableCell>
                        <TableCell className="text-xs font-semibold">
                          {formatCurrency(report.nominal)}
                        </TableCell>
                        <TableCell className="text-right">
                          <StatusBadge status={report.status} />
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-4">
          <Card className="border-border shadow-xs">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-bold">
                Lencana Reputasi & Prestasi
              </CardTitle>
              <CardDescription className="text-xs">
                Apresiasi non-finansial dari Pemkab Gresik atas kepatuhan CSR.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {isLoading ? (
                <p className="text-xs text-muted-foreground">
                  Memuat lencana...
                </p>
              ) : badges.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  Belum ada lencana yang diberikan.
                </p>
              ) : (
                badges.map((badge) => (
                  <div
                    key={badge.id}
                    className="p-3 rounded-xl border border-border bg-card space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-foreground">
                        {badge.tipe_badge}
                      </span>
                      <Badge variant="secondary" className="text-[10px]">
                        Terverifikasi
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {badge.deskripsi ??
                        "Lencana diberikan oleh sistem evaluasi kepatuhan."}
                    </p>
                  </div>
                ))
              )}
            </CardContent>
            <CardFooter className="pt-0">
              <p className="text-[11px] text-muted-foreground leading-normal">
                Lencana diberikan secara otomatis oleh sistem evaluasi kepatuhan
                BAPPEDA Kabupaten Gresik.
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
