"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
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
import { Button } from "@/components/ui/button";

const ROLE_OPTIONS = [
  { value: "perusahaan", label: "Perusahaan" },
  { value: "masyarakat", label: "Masyarakat / Desa / Instansi" },
  { value: "pemerintah", label: "Pemerintah" },
];

export default function RegisterPage() {
  const router = useRouter();
  const supabase = createClient();

  const [role, setRole] = useState("perusahaan");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const fullName = formData.get("full_name") as string;
    const selectedRole = formData.get("role") as string;

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: fullName.trim(), role: selectedRole },
      },
    });

    if (signUpError) {
      setError(
        signUpError.message === "User already registered"
          ? "Email ini sudah terdaftar. Silakan gunakan email lain atau masuk."
          : signUpError.message
      );
      setLoading(false);
      return;
    }

    if (selectedRole === "perusahaan" && data.user) {
      const namaPerusahaan = (formData.get("nama_perusahaan") as string) || fullName;
      const { error: companyError } = await supabase.from("companies").insert({
        profile_id: data.user.id,
        nama_perusahaan: namaPerusahaan.trim(),
      });

      if (companyError) {
        console.error("Gagal menambahkan data perusahaan:", companyError);
      }
    }

    router.push("/login?registered=true");
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-muted/20">
      <Card className="w-full max-w-md shadow-sm border border-border bg-card">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold">Daftar Akun</CardTitle>
          <CardDescription>
            Lengkapi formulir berikut untuk membuat akun baru.
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="full_name">Nama Lengkap</Label>
              <Input
                id="full_name"
                name="full_name"
                type="text"
                placeholder="Nama lengkap Anda"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">Peran / Jenis Akun</Label>
              <select
                id="role"
                name="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
                aria-label="Pilih Peran / Jenis Akun"
                className="w-full h-9 rounded-3xl border border-border bg-card px-3 py-1 text-sm transition-[color,box-shadow,background-color] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
              >
                {ROLE_OPTIONS.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {role === "perusahaan" && (
              <div className="space-y-2">
                <Label htmlFor="nama_perusahaan">Nama Perusahaan</Label>
                <Input
                  id="nama_perusahaan"
                  name="nama_perusahaan"
                  type="text"
                  placeholder="Nama perusahaan"
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="nama@email.com"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Kata Sandi</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Minimal 6 karakter"
                minLength={6}
                required
              />
            </div>
          </CardContent>

          <CardFooter className="flex flex-col gap-4 pt-2">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Memproses..." : "Daftar"}
            </Button>

            <p className="text-sm text-center text-muted-foreground">
              Sudah punya akun?{" "}
              <Link
                href="/login"
                className="text-foreground font-semibold underline underline-offset-4 hover:text-primary"
              >
                Masuk
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </main>
  );
}
