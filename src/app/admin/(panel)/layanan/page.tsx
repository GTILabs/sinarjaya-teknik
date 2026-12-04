import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import AdminLoading from "../loading";
import { ServiceForm } from "@/components/admin/service-form";
import { requireAdmin } from "@/lib/auth";
import { getServices } from "@/lib/data";

export const metadata: Metadata = { title: "Layanan" };

export default function AdminServicesPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <ServiceList />
    </Suspense>
  );
}

async function ServiceList() {
  await requireAdmin();
  const services = await getServices();
  return (
    <>
      <h1 className="font-display text-4xl font-bold text-ink uppercase">Layanan</h1>
      <p className="text-sm text-ink/60">Biaya pengecekan, ringkasan & keluhan yang ditangani.</p>
      <div className="mt-6 space-y-6">
        {services.map((s) => (
          <section key={s.slug} className="rounded-lg bg-white p-6 ring-1 ring-ink/10">
            <div className="mb-5 flex items-center gap-3">
              <Image
                src={s.image}
                alt=""
                width={56}
                height={42}
                className="h-10 w-14 rounded object-cover"
              />
              <h2 className="font-display text-2xl font-bold text-ink uppercase">{s.name}</h2>
            </div>
            <ServiceForm service={s} />
          </section>
        ))}
      </div>
    </>
  );
}
