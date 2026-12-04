import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ExternalLink, LogOut } from "lucide-react";
import { logout } from "@/app/admin/actions/auth";
import { AdminNav } from "@/components/admin/admin-nav";
import { requireAdmin } from "@/lib/auth";
import { hasDatabase } from "@/lib/db";

async function AdminGate({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      {!hasDatabase() && (
        <p className="mb-6 rounded-md border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-ink">
          Database belum terhubung — data yang tampil adalah data contoh dan perubahan tidak
          dapat disimpan.
        </p>
      )}
      {children}
    </>
  );
}

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-ink/10 bg-ink text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
          <Link href="/admin" className="flex items-center gap-2">
            <Image src="/images/lst.png" alt="" width={32} height={32} />
            <span className="font-display text-lg font-bold uppercase">Admin SJT</span>
          </Link>
          <Suspense fallback={<div className="h-8 w-64" />}>
            <AdminNav />
          </Suspense>
          <div className="ml-auto flex items-center gap-2 text-sm">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-1 rounded px-2 py-1.5 text-white/70 hover:text-white"
            >
              Lihat situs <ExternalLink className="size-3.5" aria-hidden />
            </Link>
            <form action={logout}>
              <button
                type="submit"
                className="flex items-center gap-1 rounded px-2 py-1.5 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <LogOut className="size-4" aria-hidden /> Keluar
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Suspense fallback={<p className="text-sm text-ink/65">Memuat…</p>}>
          <AdminGate>{children}</AdminGate>
        </Suspense>
      </div>
    </div>
  );
}
