"use client";

import { useState } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="text-xl font-extrabold tracking-tight text-foreground">
            CSR<span className="text-primary">nect</span>
          </span>
          <Badge variant="outline" className="text-[10px] font-semibold tracking-wider uppercase hidden sm:inline-flex">
            Kab. Gresik
          </Badge>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link href="#peta" className="hover:text-foreground transition-colors">
            Peta Sebaran
          </Link>
          <Link href="#leaderboard" className="hover:text-foreground transition-colors">
            Leaderboard
          </Link>
          <Link href="#laporan" className="hover:text-foreground transition-colors">
            Laporan Terverifikasi
          </Link>
          <Link href="#matching" className="hover:text-foreground transition-colors">
            Bursa Kebutuhan
          </Link>
          <Link href="#alur" className="hover:text-foreground transition-colors">
            Alur Kerja
          </Link>
        </nav>

        <div className="hidden sm:flex items-center gap-2.5">
          <Link href="/login" className={buttonVariants({ variant: "outline", size: "sm" })}>
            Masuk
          </Link>
          <Link href="/register" className={buttonVariants({ size: "sm" })}>
            Daftar Akun
          </Link>
        </div>

        <div className="flex sm:hidden items-center gap-2">
          <Link href="/login" className={buttonVariants({ variant: "outline", size: "sm" })}>
            Masuk
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md border border-border text-foreground hover:bg-muted"
            aria-label="Menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-border bg-background px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2 text-sm font-medium">
            <Link
              href="#peta"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded hover:bg-muted"
            >
              Peta Sebaran
            </Link>
            <Link
              href="#leaderboard"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded hover:bg-muted"
            >
              Leaderboard
            </Link>
            <Link
              href="#laporan"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded hover:bg-muted"
            >
              Laporan Terverifikasi
            </Link>
            <Link
              href="#matching"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded hover:bg-muted"
            >
              Bursa Kebutuhan
            </Link>
            <Link
              href="#alur"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded hover:bg-muted"
            >
              Alur Kerja
            </Link>
          </div>
          <div className="pt-2 border-t border-border flex flex-col gap-2">
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className={buttonVariants({ className: "w-full" })}
            >
              Daftar Akun Baru
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
