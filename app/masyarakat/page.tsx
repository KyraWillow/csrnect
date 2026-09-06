"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Building2,
  CheckCircle2,
  ClipboardList,
  Handshake,
  MapPin,
  Plus,
  RefreshCw,
  Send,
  Users,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/database.types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

type Request = Database["public"]["Tables"]["csr_requests"]["Row"];
type Application = Database["public"]["Tables"]["applications"]["Row"];
type RequestStatus = Database["public"]["Enums"]["request_status"];

const KATEGORI = [
  "Pendidikan",
  "Lingkungan",
  "UMKM & Ekonomi",
  "Infrastruktur & Fasilitas",
  "Kesehatan",
];
const KECAMATAN = [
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

function RequestStatusBadge({ status }: { status: RequestStatus }) {
  const labels: Record<RequestStatus, string> = {
    open: "Mencari mitra",
    matched: "Mitra dipilih",
    closed: "Ditutup",
  };
  const className =
    status === "matched"
      ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300"
      : status === "closed"
        ? "bg-muted text-muted-foreground hover:bg-muted"
        : "border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300";
  return (
    <Badge
      variant={status === "open" ? "outline" : "secondary"}
      className={className}
    >
      {labels[status]}
    </Badge>
  );
}

export default function MasyarakatPage() {
  const supabase = useMemo(() => createClient(), []);
  const [userId, setUserId] = useState<string | null>(null);
  const [requests, setRequests] = useState<Request[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState("Semua");
  const [createOpen, setCreateOpen] = useState(false);
  const [applyRequest, setApplyRequest] = useState<Request | null>(null);
  const [applicationMessage, setApplicationMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [form, setForm] = useState({
    judul: "",
    kategori: KATEGORI[0],
    deskripsi: "",
    estimasi: "",
    kecamatan: KECAMATAN[0],
    desa: "",
  });

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setLoadError("Sesi akun berakhir. Silakan masuk kembali.");
      setIsLoading(false);
      return;
    }
    setUserId(user.id);

    const [requestsResult, applicationsResult] = await Promise.all([
      supabase
        .from("csr_requests")
        .select("*")
        .order("created_at", { ascending: false }),
      supabase
        .from("applications")
        .select("*")
        .order("created_at", { ascending: false }),
    ]);
    if (requestsResult.error || applicationsResult.error) {
      setLoadError(
        requestsResult.error?.message ??
          applicationsResult.error?.message ??
          "Data belum dapat dimuat.",
      );
    } else {
      setRequests(requestsResult.data);
      setApplications(applicationsResult.data);
    }
    setIsLoading(false);
  }, [supabase]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const myRequests = useMemo(
    () =>
      requests.filter(
        (request) =>
          request.posted_by === userId && request.tipe === "kebutuhan",
      ),
    [requests, userId],
  );
  const openOffers = useMemo(
    () =>
      requests.filter(
        (request) =>
          request.tipe === "tawaran" &&
          request.status === "open" &&
          request.posted_by !== userId &&
          (categoryFilter === "Semua" || request.kategori === categoryFilter),
      ),
    [categoryFilter, requests, userId],
  );
  const myApplications = useMemo(
    () =>
      applications.filter((application) => application.applicant_id === userId),
    [applications, userId],
  );

  async function createRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!userId) return;
    setIsSaving(true);
    setActionError(null);
    const estimatedBudget = Number(form.estimasi.replace(/[^0-9]/g, ""));
    const { data, error } = await supabase
      .from("csr_requests")
      .insert({
        posted_by: userId,
        tipe: "kebutuhan",
        judul: form.judul.trim(),
        kategori: form.kategori,
        deskripsi: form.deskripsi.trim(),
        estimasi_anggaran:
          Number.isFinite(estimatedBudget) && estimatedBudget > 0
            ? estimatedBudget
            : null,
        lokasi_kecamatan: form.kecamatan,
        lokasi_desa: form.desa.trim() || null,
      })
      .select()
      .single();

    if (error) {
      setActionError(`Gagal membuat pengajuan: ${error.message}`);
    } else {
      setRequests((current) => [data, ...current]);
      setCreateOpen(false);
      setForm({
        judul: "",
        kategori: KATEGORI[0],
        deskripsi: "",
        estimasi: "",
        kecamatan: KECAMATAN[0],
        desa: "",
      });
    }
    setIsSaving(false);
  }

  async function applyToOffer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!userId || !applyRequest) return;
    setIsSaving(true);
    setActionError(null);
    const { data, error } = await supabase
      .from("applications")
      .insert({
        request_id: applyRequest.id,
        applicant_id: userId,
        pesan: applicationMessage.trim() || null,
      })
      .select()
      .single();
    if (error) {
      setActionError(
        error.code === "23505"
          ? "Anda sudah mengajukan proposal pada tawaran ini."
          : `Gagal mengirim pengajuan: ${error.message}`,
      );
    } else {
      setApplications((current) => [data, ...current]);
      setApplyRequest(null);
      setApplicationMessage("");
    }
    setIsSaving(false);
  }

  async function decideApplication(
    application: Application,
    status: "accepted" | "rejected",
  ) {
    setIsSaving(true);
    setActionError(null);
    const { error } = await supabase
      .from("applications")
      .update({ status })
      .eq("id", application.id);
    if (error) {
      setActionError(`Gagal memperbarui aplikasi: ${error.message}`);
      setIsSaving(false);
      return;
    }
    if (status === "accepted") {
      const { error: requestError } = await supabase
        .from("csr_requests")
        .update({ status: "matched" })
        .eq("id", application.request_id);
      if (requestError) {
        setActionError(
          `Aplikasi diterima, tetapi status kebutuhan belum diperbarui: ${requestError.message}`,
        );
        setIsSaving(false);
        return;
      }
      setRequests((current) =>
        current.map((request) =>
          request.id === application.request_id
            ? { ...request, status: "matched" }
            : request,
        ),
      );
    }
    setApplications((current) =>
      current.map((item) =>
        item.id === application.id ? { ...item, status } : item,
      ),
    );
    setIsSaving(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight sm:text-3xl">
              Kebutuhan & Kemitraan CSR
            </h1>
            <Badge variant="outline" className="text-xs">
              Masyarakat / Desa / Instansi
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Ajukan kebutuhan nyata wilayah Anda dan temukan tawaran program CSR
            yang relevan.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            className="w-full sm:w-auto"
            variant="outline"
            onClick={() => void loadData()}
            disabled={isLoading}
          >
            <RefreshCw
              className={`size-4 ${isLoading ? "animate-spin" : ""}`}
            />
            Muat ulang
          </Button>
          <Button
            className="w-full sm:w-auto"
            onClick={() => {
              setActionError(null);
              setCreateOpen(true);
            }}
          >
            <Plus className="size-4" />
            Ajukan kebutuhan
          </Button>
        </div>
      </div>

      {loadError && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          Gagal memuat data: {loadError}
        </div>
      )}
      {actionError && !createOpen && !applyRequest && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {actionError}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <ClipboardList className="size-4" /> Kebutuhan Saya
            </CardDescription>
            <CardTitle className="text-2xl">
              {isLoading ? "—" : myRequests.length}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Pengajuan kebutuhan yang Anda buat
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <Handshake className="size-4" /> Dalam Kemitraan
            </CardDescription>
            <CardTitle className="text-2xl">
              {isLoading
                ? "—"
                : myRequests.filter((item) => item.status === "matched").length}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Kebutuhan dengan mitra terpilih
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <Send className="size-4" /> Proposal Dikirim
            </CardDescription>
            <CardTitle className="text-2xl">
              {isLoading ? "—" : myApplications.length}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            Pengajuan Anda pada tawaran perusahaan
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="kebutuhan" className="gap-5">
        <TabsList className="max-w-full self-start overflow-x-auto">
          <TabsTrigger value="kebutuhan">Kebutuhan saya</TabsTrigger>
          <TabsTrigger value="tawaran">Tawaran perusahaan</TabsTrigger>
        </TabsList>
        <TabsContent value="kebutuhan" id="kebutuhan" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pengajuan Kebutuhan Saya</CardTitle>
              <CardDescription>
                Perusahaan dapat mengajukan diri sebagai mitra atas kebutuhan
                yang berstatus terbuka.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {isLoading ? (
                <p className="text-sm text-muted-foreground">
                  Memuat pengajuan...
                </p>
              ) : myRequests.length === 0 ? (
                <div className="rounded-lg border border-dashed p-6 text-center">
                  <ClipboardList className="mx-auto size-6 text-muted-foreground" />
                  <p className="mt-3 font-medium">
                    Belum ada kebutuhan yang diajukan
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Buat pengajuan terstruktur agar perusahaan dapat menemukan
                    kebutuhan wilayah Anda.
                  </p>
                  <Button
                    className="mt-4"
                    size="sm"
                    onClick={() => setCreateOpen(true)}
                  >
                    <Plus className="size-4" />
                    Ajukan kebutuhan
                  </Button>
                </div>
              ) : (
                myRequests.map((request) => {
                  const incomingApplications = applications.filter(
                    (application) => application.request_id === request.id,
                  );
                  return (
                    <div
                      key={request.id}
                      className="rounded-xl border border-border p-4"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="secondary">
                              {request.kategori}
                            </Badge>
                            <RequestStatusBadge status={request.status} />
                          </div>
                          <h3 className="mt-2 font-semibold">
                            {request.judul}
                          </h3>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {request.deskripsi}
                          </p>
                        </div>
                        <p className="shrink-0 text-sm font-semibold">
                          {formatCurrency(request.estimasi_anggaran)}
                        </p>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5" />
                          {request.lokasi_desa
                            ? `${request.lokasi_desa}, `
                            : ""}
                          {request.lokasi_kecamatan}
                        </span>
                        <span>Diajukan {formatDate(request.created_at)}</span>
                        <span>{incomingApplications.length} peminat</span>
                      </div>
                      {incomingApplications.length > 0 && (
                        <div className="mt-4 border-t border-border pt-4">
                          <p className="text-sm font-semibold">
                            Peminat kemitraan
                          </p>
                          <div className="mt-2 space-y-2">
                            {incomingApplications.map((application) => (
                              <div
                                key={application.id}
                                className="flex flex-col gap-3 rounded-lg bg-muted/40 p-3 sm:flex-row sm:items-center sm:justify-between"
                              >
                                <div>
                                  <p className="text-sm font-medium">
                                    Perusahaan terdaftar
                                  </p>
                                  <p className="mt-1 text-xs text-muted-foreground">
                                    {application.pesan ||
                                      "Tidak ada pesan tambahan."}
                                  </p>
                                </div>
                                <div className="flex w-full items-center gap-2 sm:w-auto">
                                  {application.status === "applied" &&
                                  request.status === "open" ? (
                                    <>
                                      <Button
                                        className="flex-1 sm:flex-none"
                                        size="sm"
                                        variant="outline"
                                        disabled={isSaving}
                                        onClick={() =>
                                          void decideApplication(
                                            application,
                                            "rejected",
                                          )
                                        }
                                      >
                                        Tolak
                                      </Button>
                                      <Button
                                        className="flex-1 sm:flex-none"
                                        size="sm"
                                        disabled={isSaving}
                                        onClick={() =>
                                          void decideApplication(
                                            application,
                                            "accepted",
                                          )
                                        }
                                      >
                                        <CheckCircle2 className="size-4" />
                                        Pilih mitra
                                      </Button>
                                    </>
                                  ) : (
                                    <Badge
                                      variant={
                                        application.status === "accepted"
                                          ? "secondary"
                                          : "outline"
                                      }
                                    >
                                      {application.status === "accepted"
                                        ? "Diterima"
                                        : "Ditolak"}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="tawaran" id="tawaran" className="space-y-4">
          <Card>
            <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Tawaran Program CSR Perusahaan</CardTitle>
                <CardDescription className="mt-1">
                  Pilih tawaran yang sesuai dengan kebutuhan dan ajukan proposal
                  kemitraan.
                </CardDescription>
              </div>
              <Select
                value={categoryFilter}
                onValueChange={(value) => setCategoryFilter(value ?? "Semua")}
              >
                <SelectTrigger className="w-full sm:w-56">
                  <SelectValue placeholder="Filter kategori" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Semua">Semua kategori</SelectItem>
                  {KATEGORI.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <p className="text-sm text-muted-foreground">
                  Memuat tawaran...
                </p>
              ) : openOffers.length === 0 ? (
                <div className="rounded-lg border border-dashed p-6 text-center">
                  <Building2 className="mx-auto size-6 text-muted-foreground" />
                  <p className="mt-3 font-medium">
                    Belum ada tawaran yang sesuai
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Tawaran baru dari perusahaan akan tampil di halaman ini.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {openOffers.map((offer) => {
                    const hasApplied = myApplications.some(
                      (application) => application.request_id === offer.id,
                    );
                    return (
                      <Card key={offer.id} className="flex flex-col">
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between gap-2">
                            <Badge variant="secondary">{offer.kategori}</Badge>
                            <RequestStatusBadge status={offer.status} />
                          </div>
                          <CardTitle className="mt-3 text-base">
                            {offer.judul}
                          </CardTitle>
                          <CardDescription>
                            Perusahaan terdaftar · {offer.lokasi_kecamatan}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1 text-sm text-muted-foreground">
                          <p>{offer.deskripsi}</p>
                          <p className="mt-3 font-semibold text-foreground">
                            Anggaran: {formatCurrency(offer.estimasi_anggaran)}
                          </p>
                        </CardContent>
                        <CardFooter className="border-t border-border pt-4">
                          <Button
                            className="w-full"
                            variant={hasApplied ? "outline" : "default"}
                            disabled={hasApplied}
                            onClick={() => {
                              setActionError(null);
                              setApplyRequest(offer);
                            }}
                          >
                            {hasApplied
                              ? "Proposal sudah dikirim"
                              : "Ajukan proposal"}
                          </Button>
                        </CardFooter>
                      </Card>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Ajukan Kebutuhan CSR</DialogTitle>
            <DialogDescription>
              Jelaskan kebutuhan riil yang dapat dipertimbangkan perusahaan
              sebagai program CSR.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={createRequest} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="judul">Judul kebutuhan</Label>
              <Input
                id="judul"
                required
                value={form.judul}
                onChange={(event) =>
                  setForm({ ...form, judul: event.target.value })
                }
                placeholder="Contoh: Pengadaan fasilitas air bersih"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Kategori</Label>
                <Select
                  value={form.kategori}
                  onValueChange={(value) =>
                    value && setForm({ ...form, kategori: value })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {KATEGORI.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="estimasi">Estimasi anggaran</Label>
                <Input
                  id="estimasi"
                  inputMode="numeric"
                  value={form.estimasi}
                  onChange={(event) =>
                    setForm({ ...form, estimasi: event.target.value })
                  }
                  placeholder="Contoh: 150000000"
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Kecamatan</Label>
                <Select
                  value={form.kecamatan}
                  onValueChange={(value) =>
                    value && setForm({ ...form, kecamatan: value })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {KECAMATAN.map((kecamatan) => (
                      <SelectItem key={kecamatan} value={kecamatan}>
                        {kecamatan}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="desa">Desa/kelurahan</Label>
                <Input
                  id="desa"
                  value={form.desa}
                  onChange={(event) =>
                    setForm({ ...form, desa: event.target.value })
                  }
                  placeholder="Contoh: Desa Sukomulyo"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="deskripsi">Deskripsi kebutuhan</Label>
              <Textarea
                id="deskripsi"
                required
                rows={4}
                value={form.deskripsi}
                onChange={(event) =>
                  setForm({ ...form, deskripsi: event.target.value })
                }
                placeholder="Jelaskan latar belakang, target penerima manfaat, serta dampak yang diharapkan."
              />
            </div>
            {actionError && (
              <p className="text-sm text-destructive">{actionError}</p>
            )}
            <DialogFooter>
              <Button
                className="w-full sm:w-auto"
                type="button"
                variant="outline"
                onClick={() => setCreateOpen(false)}
                disabled={isSaving}
              >
                Batal
              </Button>
              <Button
                className="w-full sm:w-auto"
                type="submit"
                disabled={isSaving}
              >
                {isSaving ? "Mengirim..." : "Kirim pengajuan"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={applyRequest !== null}
        onOpenChange={(open) => !open && setApplyRequest(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Ajukan Proposal Kemitraan</DialogTitle>
            <DialogDescription>{applyRequest?.judul}</DialogDescription>
          </DialogHeader>
          <form onSubmit={applyToOffer} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pesan">Pesan untuk perusahaan</Label>
              <Textarea
                id="pesan"
                rows={4}
                value={applicationMessage}
                onChange={(event) => setApplicationMessage(event.target.value)}
                placeholder="Jelaskan kesesuaian kebutuhan wilayah Anda dengan tawaran program ini."
              />
            </div>
            {actionError && (
              <p className="text-sm text-destructive">{actionError}</p>
            )}
            <DialogFooter>
              <Button
                className="w-full sm:w-auto"
                type="button"
                variant="outline"
                onClick={() => setApplyRequest(null)}
                disabled={isSaving}
              >
                Batal
              </Button>
              <Button
                className="w-full sm:w-auto"
                type="submit"
                disabled={isSaving}
              >
                <Send className="size-4" />
                {isSaving ? "Mengirim..." : "Kirim proposal"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
