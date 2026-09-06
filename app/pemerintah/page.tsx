"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock3,
  FileCheck2,
  FileWarning,
  MapPin,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/database.types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";

type ReportStatus = Database["public"]["Enums"]["report_status"];
type Report = Database["public"]["Tables"]["csr_reports"]["Row"];
type Company = Database["public"]["Tables"]["companies"]["Row"];
type Evidence = Database["public"]["Tables"]["evidence_files"]["Row"];

const statusLabel: Record<ReportStatus, string> = {
  pending: "Menunggu review",
  verified: "Terverifikasi",
  rejected: "Ditolak",
};

function StatusBadge({ status }: { status: ReportStatus }) {
  if (status === "verified") {
    return (
      <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300">
        Terverifikasi
      </Badge>
    );
  }
  if (status === "rejected") {
    return <Badge variant="destructive">Ditolak</Badge>;
  }
  return (
    <Badge
      variant="outline"
      className="border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
    >
      Menunggu review
    </Badge>
  );
}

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

export default function PemerintahDashboardPage() {
  const supabase = useMemo(() => createClient(), []);
  const [reports, setReports] = useState<Report[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [evidenceByReport, setEvidenceByReport] = useState<
    Record<string, Evidence[]>
  >({});
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | ReportStatus>(
    "pending",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [reviewNote, setReviewNote] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);

    const [reportsResult, companiesResult, evidenceResult] = await Promise.all([
      supabase
        .from("csr_reports")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase.from("companies").select("*").order("nama_perusahaan"),
      supabase
        .from("evidence_files")
        .select("*")
        .order("uploaded_at", { ascending: false }),
    ]);

    if (reportsResult.error || companiesResult.error || evidenceResult.error) {
      setLoadError(
        reportsResult.error?.message ??
          companiesResult.error?.message ??
          evidenceResult.error?.message ??
          "Data belum dapat dimuat.",
      );
    } else {
      setReports(reportsResult.data);
      setCompanies(companiesResult.data);
      const groupedEvidence = evidenceResult.data.reduce<
        Record<string, Evidence[]>
      >((grouped, item) => {
        (grouped[item.report_id] ??= []).push(item);
        return grouped;
      }, {});
      setEvidenceByReport(groupedEvidence);
    }

    setIsLoading(false);
  }, [supabase]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const companyById = useMemo(
    () => new Map(companies.map((company) => [company.id, company])),
    [companies],
  );

  const stats = useMemo(() => {
    const verified = reports.filter((report) => report.status === "verified");
    const reportedCompanyIds = new Set(
      reports.map((report) => report.company_id),
    );
    return {
      pending: reports.filter((report) => report.status === "pending").length,
      verified: verified.length,
      totalVerifiedValue: verified.reduce(
        (total, report) => total + Number(report.nominal ?? 0),
        0,
      ),
      compliantCompanies: reportedCompanyIds.size,
    };
  }, [reports]);

  const filteredReports = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return reports.filter((report) => {
      const company = companyById.get(report.company_id);
      const matchesStatus =
        statusFilter === "all" || report.status === statusFilter;
      const matchesSearch =
        !normalizedQuery ||
        [
          report.judul,
          report.kategori,
          report.lokasi_kecamatan,
          company?.nama_perusahaan,
        ]
          .filter(Boolean)
          .some((value) => value?.toLowerCase().includes(normalizedQuery));
      return matchesStatus && matchesSearch;
    });
  }, [companyById, reports, searchQuery, statusFilter]);

  const companiesWithoutReports = useMemo(
    () =>
      companies.filter(
        (company) =>
          !reports.some((report) => report.company_id === company.id),
      ),
    [companies, reports],
  );

  function openReview(report: Report) {
    setSelectedReport(report);
    setReviewNote(report.catatan_verifikasi ?? "");
    setActionError(null);
  }

  async function submitReview(
    nextStatus: Extract<ReportStatus, "verified" | "rejected">,
  ) {
    if (!selectedReport) return;
    if (nextStatus === "rejected" && !reviewNote.trim()) {
      setActionError("Catatan verifikator wajib diisi saat menolak laporan.");
      return;
    }

    setIsSaving(true);
    setActionError(null);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setActionError("Sesi Anda berakhir. Silakan masuk kembali.");
      setIsSaving(false);
      return;
    }

    const reviewedAt = new Date().toISOString();
    const { error } = await supabase
      .from("csr_reports")
      .update({
        status: nextStatus,
        catatan_verifikasi: reviewNote.trim() || null,
        reviewed_by: user.id,
        reviewed_at: reviewedAt,
      })
      .eq("id", selectedReport.id);

    if (error) {
      setActionError(`Gagal menyimpan hasil review: ${error.message}`);
    } else {
      setReports((currentReports) =>
        currentReports.map((report) =>
          report.id === selectedReport.id
            ? {
                ...report,
                status: nextStatus,
                catatan_verifikasi: reviewNote.trim() || null,
                reviewed_by: user.id,
                reviewed_at: reviewedAt,
              }
            : report,
        ),
      );
      setSelectedReport(null);
    }
    setIsSaving(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight sm:text-3xl">
              Monitoring & Verifikasi CSR
            </h1>
            <Badge variant="outline" className="text-xs">
              BAPPEDA Kabupaten Gresik
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Validasi laporan berbasis bukti dan pantau kepatuhan perusahaan
            dalam satu dashboard.
          </p>
        </div>
        <Button
          className="w-full sm:w-auto"
          variant="outline"
          onClick={() => void loadData()}
          disabled={isLoading}
        >
          <RefreshCw className={`size-4 ${isLoading ? "animate-spin" : ""}`} />
          Muat ulang data
        </Button>
      </div>

      {loadError && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          Gagal memuat data: {loadError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <Clock3 className="size-4" /> Menunggu Verifikasi
            </CardDescription>
            <CardTitle className="text-2xl">
              {isLoading ? "—" : stats.pending}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Laporan perlu ditinjau oleh verifikator
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <FileCheck2 className="size-4" /> Laporan Tervalidasi
            </CardDescription>
            <CardTitle className="text-2xl">
              {isLoading ? "—" : stats.verified}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Siap ditampilkan di portal publik
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <CheckCircle2 className="size-4" /> Perusahaan Melapor
            </CardDescription>
            <CardTitle className="text-2xl">
              {isLoading
                ? "—"
                : `${stats.compliantCompanies}/${companies.length}`}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Memiliki setidaknya satu laporan CSR
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <FileWarning className="size-4" /> Dana Tervalidasi
            </CardDescription>
            <CardTitle className="text-2xl">
              {isLoading ? "—" : formatCurrency(stats.totalVerifiedValue)}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Akumulasi laporan berstatus verified
          </CardContent>
        </Card>
      </div>

      <Card id="verifikasi">
        <CardHeader className="gap-4 border-b border-border">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <CardTitle>Antrean Verifikasi Laporan</CardTitle>
              <CardDescription className="mt-1">
                Buka laporan untuk memeriksa detail program dan dokumen bukti
                sebelum mengambil keputusan.
              </CardDescription>
            </div>
            <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
              <Input
                className="sm:w-64"
                placeholder="Cari program atau perusahaan..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              <Select
                value={statusFilter}
                onValueChange={(value) =>
                  setStatusFilter(value as "all" | ReportStatus)
                }
              >
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Pilih status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Menunggu review</SelectItem>
                  <SelectItem value="all">Semua status</SelectItem>
                  <SelectItem value="verified">Terverifikasi</SelectItem>
                  <SelectItem value="rejected">Ditolak</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table className="min-w-180">
              <TableHeader>
                <TableRow>
                  <TableHead>Program & Perusahaan</TableHead>
                  <TableHead>Lokasi</TableHead>
                  <TableHead>Nilai</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="py-10 text-center text-muted-foreground"
                    >
                      Memuat laporan...
                    </TableCell>
                  </TableRow>
                ) : filteredReports.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="py-10 text-center text-muted-foreground"
                    >
                      Tidak ada laporan yang sesuai.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredReports.map((report) => {
                    const company = companyById.get(report.company_id);
                    return (
                      <TableRow key={report.id}>
                        <TableCell>
                          <div className="font-semibold">{report.judul}</div>
                          <div className="mt-1 text-xs text-muted-foreground">
                            {company?.nama_perusahaan ??
                              "Perusahaan tidak ditemukan"}{" "}
                            · {report.kategori}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">
                          <div className="flex items-center gap-1">
                            <MapPin className="size-3.5 text-muted-foreground" />
                            {report.lokasi_kecamatan}
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">
                            {report.lokasi_desa ?? "Lokasi detail belum diisi"}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm font-medium">
                          {formatCurrency(report.nominal)}
                        </TableCell>
                        <TableCell>
                          <StatusBadge status={report.status} />
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {formatDate(report.tanggal_pelaksanaan)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant={
                              report.status === "pending"
                                ? "default"
                                : "outline"
                            }
                            size="sm"
                            onClick={() => openReview(report)}
                          >
                            {report.status === "pending"
                              ? "Review"
                              : "Lihat detail"}
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card id="kepatuhan">
        <CardHeader>
          <CardTitle>Rekap Kepatuhan Perusahaan</CardTitle>
          <CardDescription>
            Perusahaan terdaftar yang belum memiliki laporan CSR dapat
            ditindaklanjuti sebagai dasar komunikasi atau surat peringatan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-sm text-muted-foreground">
              Memuat rekap kepatuhan...
            </p>
          ) : companiesWithoutReports.length === 0 ? (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
              Semua perusahaan terdaftar telah memiliki laporan CSR.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {companiesWithoutReports.map((company) => (
                <div
                  key={company.id}
                  className="rounded-xl border border-border p-4"
                >
                  <div className="font-semibold">{company.nama_perusahaan}</div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {company.sektor ?? "Sektor belum diisi"}
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="size-3.5" />
                    {company.kecamatan ?? "Kecamatan belum diisi"}
                  </div>
                  <Badge
                    variant="outline"
                    className="mt-3 border-amber-300 text-amber-800 dark:text-amber-300"
                  >
                    Belum melapor
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog
        open={selectedReport !== null}
        onOpenChange={(open) => !open && setSelectedReport(null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          {selectedReport && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedReport.judul}</DialogTitle>
                <DialogDescription>
                  {companyById.get(selectedReport.company_id)
                    ?.nama_perusahaan ?? "Perusahaan tidak ditemukan"}{" "}
                  · Laporan dibuat {formatDate(selectedReport.created_at)}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Kategori
                  </p>
                  <p className="mt-1 text-sm">{selectedReport.kategori}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Nilai kontribusi
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {formatCurrency(selectedReport.nominal)}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Penerima manfaat
                  </p>
                  <p className="mt-1 text-sm">
                    {selectedReport.penerima_manfaat ?? "Belum diisi"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Lokasi
                  </p>
                  <p className="mt-1 text-sm">
                    {selectedReport.lokasi_desa
                      ? `${selectedReport.lokasi_desa}, `
                      : ""}
                    {selectedReport.lokasi_kecamatan}
                  </p>
                </div>
              </div>
              <div>
                <Label>Deskripsi dan dampak program</Label>
                <p className="mt-2 rounded-lg bg-muted/50 p-3 text-sm leading-relaxed">
                  {selectedReport.deskripsi ?? "Tidak ada deskripsi program."}
                </p>
              </div>
              <div>
                <Label>Dokumen bukti</Label>
                <div className="mt-2 space-y-2">
                  {(evidenceByReport[selectedReport.id] ?? []).length === 0 ? (
                    <p className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">
                      Belum ada dokumen bukti yang dilampirkan.
                    </p>
                  ) : (
                    evidenceByReport[selectedReport.id].map((evidence) => (
                      <a
                        key={evidence.id}
                        href={evidence.file_url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-lg border border-border p-3 text-sm hover:bg-muted"
                      >
                        <span className="font-medium">
                          {evidence.file_type.replaceAll("_", " ")}
                        </span>
                        <span className="text-xs text-primary">
                          Buka bukti ↗
                        </span>
                      </a>
                    ))
                  )}
                </div>
              </div>
              {selectedReport.status === "pending" ? (
                <div className="space-y-2">
                  <Label htmlFor="review-note">Catatan verifikator</Label>
                  <Textarea
                    id="review-note"
                    value={reviewNote}
                    onChange={(event) => setReviewNote(event.target.value)}
                    placeholder="Tuliskan dasar persetujuan atau alasan penolakan laporan..."
                    rows={3}
                  />
                  {actionError && (
                    <p className="text-sm text-destructive">{actionError}</p>
                  )}
                </div>
              ) : (
                <div className="rounded-lg border border-border bg-muted/40 p-3 text-sm">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={selectedReport.status} />
                    <span className="text-muted-foreground">
                      Ditinjau{" "}
                      {selectedReport.reviewed_at
                        ? formatDate(selectedReport.reviewed_at)
                        : "—"}
                    </span>
                  </div>
                  {selectedReport.catatan_verifikasi && (
                    <p className="mt-2 text-muted-foreground">
                      {selectedReport.catatan_verifikasi}
                    </p>
                  )}
                </div>
              )}
              <DialogFooter>
                {selectedReport.status === "pending" ? (
                  <>
                    <Button
                      className="w-full sm:w-auto"
                      variant="destructive"
                      onClick={() => void submitReview("rejected")}
                      disabled={isSaving}
                    >
                      <XCircle className="size-4" />
                      Tolak laporan
                    </Button>
                    <Button
                      className="w-full sm:w-auto"
                      onClick={() => void submitReview("verified")}
                      disabled={isSaving}
                    >
                      <CheckCircle2 className="size-4" />
                      {isSaving ? "Menyimpan..." : "Verifikasi laporan"}
                    </Button>
                  </>
                ) : (
                  <Button
                    className="w-full sm:w-auto"
                    variant="outline"
                    onClick={() => setSelectedReport(null)}
                  >
                    Tutup
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
