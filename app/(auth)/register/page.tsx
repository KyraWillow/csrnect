"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const ROLE_OPTIONS = [
  { value: "perusahaan", label: "Perusahaan" },
  { value: "masyarakat", label: "Masyarakat / Desa / Instansi" },
  { value: "pemerintah", label: "Pemerintah" }, // pertimbangkan disembunyikan di produksi
];

export default function RegisterPage() {
  const router = useRouter();
  const supabase = createClient();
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
    const role = formData.get("role") as string;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, role },
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    // Kalau role = perusahaan, langsung buat baris di companies juga
    if (role === "perusahaan" && data.user) {
      const namaPerusahaan = formData.get("nama_perusahaan") as string;
      await supabase.from("companies").insert({
        profile_id: data.user.id,
        nama_perusahaan: namaPerusahaan,
      });
    }

    router.push("/login?registered=true");
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-16 space-y-4">
      <h1 className="text-2xl font-bold">Daftar Akun</h1>

      <div>
        <label className="block text-sm mb-1">Nama Lengkap</label>
        <input
          name="full_name"
          required
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Peran</label>
        <select
          name="role"
          required
          className="w-full border rounded px-3 py-2"
        >
          {ROLE_OPTIONS.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      {/* Munculkan field ini pakai JS kalau role === 'perusahaan', simplifikasi dulu tampilkan selalu */}
      <div>
        <label className="block text-sm mb-1">
          Nama Perusahaan (khusus role Perusahaan)
        </label>
        <input
          name="nama_perusahaan"
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Email</label>
        <input
          name="email"
          type="email"
          required
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm mb-1">Password</label>
        <input
          name="password"
          type="password"
          required
          minLength={6}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white rounded py-2"
      >
        {loading ? "Memproses..." : "Daftar"}
      </button>
    </form>
  );
}
