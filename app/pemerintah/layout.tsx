"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";

export default function PemerintahLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 w-full border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="min-h-16 py-3 flex items-center justify-between gap-2 sm:gap-4">
            <Link
              href="/pemerintah"
              className="flex min-w-0 items-center gap-2"
            >
              <span className="text-xl font-extrabold tracking-tight">
                CSR<span className="text-primary">nect</span>
              </span>
              <Badge
                variant="secondary"
                className="hidden sm:inline-flex text-xs font-semibold"
              >
                Portal Pemerintah
              </Badge>
            </Link>

            <div className="flex items-center gap-2">
              <Link
                href="/"
                className={buttonVariants({
                  variant: "ghost",
                  size: "sm",
                  className: "px-2 sm:px-3",
                })}
              >
                <span className="hidden sm:inline">Portal Publik</span>
                <span className="sm:hidden">Publik</span>
              </Link>
              <Button onClick={handleLogout} variant="outline" size="sm">
                <LogOut className="size-4" />
                <span className="hidden sm:inline">Keluar</span>
              </Button>
            </div>
          </div>

          <nav className="-mx-4 flex items-center gap-1 overflow-x-auto border-t border-border/60 px-4 py-2 -mb-px sm:mx-0 sm:px-0">
            <Link
              href="/pemerintah"
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                pathname === "/pemerintah"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <LayoutDashboard className="size-3.5" />
              Monitoring & Verifikasi
            </Link>
            <a
              href="#kepatuhan"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <ShieldCheck className="size-3.5" />
              Rekap Kepatuhan
            </a>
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
