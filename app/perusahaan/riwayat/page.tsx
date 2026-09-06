"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/database.types";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

type Report = Database["public"]["Tables"]["csr_reports"]["Row"];
type ReportStatus = Database["public"]["Enums"]["report_status"];

function formatCurrency(value: number | null) {
  if (value === null) return "Non-finansial";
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

function StatusBadge({ status }: { status: ReportStatus }) {
  if (status === "verified")
    return (
      <Badge
        variant="secondary"
        className="text-xs text-emerald-700 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300"
      >
        Tervalidasi
      </Badge>
    );
  if (status === "pending")
    return (
      <Badge
        variant="outline"
        className="text-xs text-amber-700 border-amber-300 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-300"
      >
        Menunggu Review
      </Badge>
    );
  return (
    <Badge variant="destructive" className="text-xs">
      Ditolak
    </Badge>
  );
}

export default function RiwayatLaporanPage() {
  const supabase = useMemo(() => createClient(), []);
  const [reports, setReports] = useState<Report[]>([]);
  const [filterStatus, setFilterStatus] = useState<"all" | ReportStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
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

    const { data: company, error: companyError } = await supabase
      .from("companies")
      .select("id")
      .eq("profile_id", user.id)
      .maybeSingle();
    if (companyError) {
      setLoadError(companyError.message);
      setIsLoading(false);
      return;
    }
    if (!company) {
      setReports([]);
      setIsLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("csr_reports")
      .select("*")
      .eq("company_id", company.id)
      .order("created_at", { ascending: false });
    if (error) setLoadError(error.message);
    else setReports(data);
    setIsLoading(false);
  }, [supabase]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const filteredReports = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return reports.filter((report) => {
      const matchesStatus =
        filterStatus === "all" || report.status === filterStatus;
      const matchesSearch =
        !query ||
        [
          report.id,
          report.judul,
          report.kategori,
          report.lokasi_kecamatan,
          report.lokasi_desa,
          report.penerima_manfaat,
        ]
          .filter((value): value is string => Boolean(value))
          .some((value) => value.toLowerCase().includes(query));
      return matchesStatus && matchesSearch;
    });
  }, [filterStatus, reports, searchQuery]);

  const verifiedCount = reports.filter(
    (report) => report.status === "verified",
  ).length;
  const pendingCount = reports.filter(
    (report) => report.status === "pending",
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Riwayat Pelaporan CSR
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Daftar lengkap seluruh program CSR yang telah dilaporkan beserta
            catatan evaluasi dari verifikator pemerintah.
          </p>
        </div>
        <Link
          href="/perusahaan/lapor"
          className={`${buttonVariants({ size: "default" })} w-full sm:w-auto`}
        >
          + Buat Laporan Baru
        </Link>
      </div>
      {loadError && (
        <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          Gagal memuat riwayat laporan: {loadError}
        </p>
      )}
      <Card className="border-border shadow-xs">
        <CardHeader className="pb-4 border-b border-border">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["all", `Semua Status (${reports.length})`],
                  ["verified", `Tervalidasi (${verifiedCount})`],
                  ["pending", `Menunggu Review (${pendingCount})`],
                ] as const
              ).map(([status, label]) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${filterStatus === status ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-border hover:bg-muted"}`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="w-full sm:w-64">
              <Input
                placeholder="Cari nama program / kecamatan..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="h-8 text-xs"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table className="min-w-225">
            <TableHeader>
              <TableRow>
                <TableHead className="w-28">ID Laporan</TableHead>
                <TableHead>Program CSR</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Lokasi</TableHead>
                <TableHead>Nominal</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">
                  Catatan Verifikator
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center py-8 text-muted-foreground text-xs"
                  >
                    Memuat riwayat laporan...
                  </TableCell>
                </TableRow>
              ) : filteredReports.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center py-8 text-muted-foreground text-xs"
                  >
                    {reports.length === 0
                      ? "Belum ada laporan CSR untuk perusahaan ini."
                      : "Tidak ada laporan yang sesuai dengan filter."}
                  </TableCell>
                </TableRow>
              ) : (
                filteredReports.map((report) => (
                  <TableRow key={report.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {report.id}
                    </TableCell>
                    <TableCell>
                      <div className="font-bold text-sm text-foreground">
                        {report.judul}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Penerima:{" "}
                        {report.penerima_manfaat ?? "Belum dicantumkan"} •{" "}
                        {formatDate(report.tanggal_pelaksanaan)}
                      </div>
                    </TableCell>
                    <TableCell className="text-xs">
                      <Badge variant="secondary" className="text-[10px]">
                        {report.kategori}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs font-medium">
                      {report.lokasi_desa ? `${report.lokasi_desa}, ` : ""}Kec.{" "}
                      {report.lokasi_kecamatan}
                    </TableCell>
                    <TableCell className="text-xs font-bold text-foreground">
                      {formatCurrency(report.nominal)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={report.status} />
                    </TableCell>
                    <TableCell
                      className="text-right text-xs text-muted-foreground max-w-xs truncate"
                      title={report.catatan_verifikasi ?? undefined}
                    >
                      {report.catatan_verifikasi ??
                        "Belum ada catatan verifikator."}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
