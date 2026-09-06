"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function PerusahaanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const navItems = [
    { label: "Ringkasan", href: "/perusahaan" },
    { label: "Lapor CSR Baru", href: "/perusahaan/lapor" },
    { label: "Riwayat Laporan", href: "/perusahaan/riwayat" },
    { label: "Bursa Kebutuhan Desa", href: "/perusahaan/bursa" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 w-full border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex min-h-16 flex-col gap-3 py-3 sm:h-16 sm:flex-row sm:items-center sm:justify-between sm:py-0">
            <Link
              href="/perusahaan"
              className="flex min-w-0 items-center gap-2"
            >
              <span className="text-xl font-extrabold tracking-tight">
                CSR<span className="text-primary">nect</span>
              </span>
              <Badge
                variant="secondary"
                className="hidden text-xs font-semibold sm:inline-flex"
              >
                Portal Perusahaan
              </Badge>
            </Link>

            <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center sm:gap-3">
              <Link
                href="/"
                className={`${buttonVariants({ variant: "ghost", size: "sm" })} w-full sm:w-auto`}
              >
                Lihat Portal Publik
              </Link>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="w-full sm:w-auto"
              >
                Keluar
              </Button>
            </div>
          </div>

          <nav
            aria-label="Navigasi portal perusahaan"
            className="-mx-4 flex items-center gap-1 overflow-x-auto border-t border-border/60 px-4 py-2 [-webkit-overflow-scrolling:touch] sm:mx-0 sm:px-0"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
}
