import type { Metadata } from "next";
import { Suspense } from "react";
import AdminLoading from "../loading";
import { SettingsForm } from "@/components/admin/settings-form";
import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Pengaturan" };

export default function AdminSettingsPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Settings />
    </Suspense>
  );
}

async function Settings() {
  await requireAdmin();
  const settings = await getSettings();
  return (
    <>
      <h1 className="font-display text-4xl font-bold text-ink uppercase">Pengaturan usaha</h1>
      <p className="text-sm text-ink/65">
        Alamat, jam buka & peta yang tampil di halaman Kontak, Beranda, dan footer.
      </p>
      <SettingsForm settings={settings} />
    </>
  );
}
