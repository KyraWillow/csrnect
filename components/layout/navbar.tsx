"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const ROLE_HOME: Record<string, string> = {
  perusahaan: "/perusahaan",
  pemerintah: "/pemerintah",
  masyarakat: "/masyarakat",
};

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [dashboardHref, setDashboardHref] = useState("/");

  useEffect(() => {
    const supabase = createClient();
    let isMounted = true;

    async function loadUserAndRole() {
      const {
        data: { user: authenticatedUser },
      } = await supabase.auth.getUser();

      if (!isMounted) return;
      setUser(authenticatedUser);

      if (!authenticatedUser) {
        setDashboardHref("/");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", authenticatedUser.id)
        .maybeSingle();

      if (isMounted) {
        setDashboardHref(profile ? (ROLE_HOME[profile.role] ?? "/") : "/");
      }
    }

    void loadUserAndRole();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      void loadUserAndRole();
    });
    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <span className="text-xl font-extrabold tracking-tight text-foreground">
            CSR<span className="text-primary">nect</span>
          </span>
          <Badge
            variant="outline"
            className="text-[10px] font-semibold tracking-wider uppercase hidden sm:inline-flex"
          >
            Kab. Gresik
          </Badge>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link
            href="/#peta"
            className="hover:text-foreground transition-colors"
          >
            Peta Sebaran
          </Link>
          <Link
            href="/#leaderboard"
            className="hover:text-foreground transition-colors"
          >
            Leaderboard
          </Link>
          <Link
            href="/#laporan"
            className="hover:text-foreground transition-colors"
          >
            Laporan Terverifikasi
          </Link>
          <Link
            href="/#matching"
            className="hover:text-foreground transition-colors"
          >
            Bursa Kebutuhan
          </Link>
          <Link
            href="/#alur"
            className="hover:text-foreground transition-colors"
          >
            Alur Kerja
          </Link>
        </nav>

        {user ? (
          <Link
            href={dashboardHref}
            className={buttonVariants({
              size: "sm",
              className: "hidden max-w-48 truncate md:inline-flex",
            })}
          >
            {user.user_metadata?.full_name || user.email}
          </Link>
        ) : (
          <div className="hidden sm:flex items-center gap-2.5">
            <Link
              href="/login"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Masuk
            </Link>
            <Link href="/register" className={buttonVariants({ size: "sm" })}>
              Daftar Akun
            </Link>
          </div>
        )}

        <button
          className="md:hidden rounded-md p-2 text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-b border-border bg-background px-4 py-4 space-y-3"
        >
          <div className="flex flex-col space-y-2 text-sm font-medium">
            <Link
              href="/#peta"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded px-3 py-2.5 hover:bg-muted"
            >
              Peta Sebaran
            </Link>
            <Link
              href="/#leaderboard"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded px-3 py-2.5 hover:bg-muted"
            >
              Leaderboard
            </Link>
            <Link
              href="/#laporan"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded px-3 py-2.5 hover:bg-muted"
            >
              Laporan Terverifikasi
            </Link>
            <Link
              href="/#matching"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded px-3 py-2.5 hover:bg-muted"
            >
              Bursa Kebutuhan
            </Link>
            <Link
              href="/#alur"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded px-3 py-2.5 hover:bg-muted"
            >
              Alur Kerja
            </Link>
          </div>
          <div className="flex flex-col gap-2 border-t border-border pt-2">
            {user ? (
              <Link
                href={dashboardHref}
                onClick={() => setMobileMenuOpen(false)}
                className={buttonVariants({ className: "w-full" })}
              >
                {user.user_metadata?.full_name || user.email}
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className={buttonVariants({
                    variant: "outline",
                    className: "w-full",
                  })}
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className={buttonVariants({ className: "w-full" })}
                >
                  Daftar Akun Baru
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
