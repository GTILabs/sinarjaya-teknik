import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { PageHero } from "@/components/section-heading";
import { getServices } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Booking Teknisi",
  description:
    "Pesan teknisi service kulkas, mesin cuci, freezer, showcase & chiller ke rumah Anda di Bandung & Cimahi.",
  path: "/booking",
});

export default async function BookingPage(props: PageProps<"/booking">) {
  const services = await getServices();
  return (
    <>
      <PageHero
        eyebrow="Booking teknisi"
        title="Jadwalkan kunjungan teknisi"
        description="Isi data singkat di bawah. Pesanan dikirim ke WhatsApp admin dan kami konfirmasi jadwalnya secepatnya."
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg bg-white p-6 ring-1 ring-ink/10 sm:p-8">
          <Suspense fallback={<BookingForm services={services} />}>
            <BookingForm services={services} searchParams={props.searchParams} />
          </Suspense>
        </div>
        <aside className="space-y-4">
          {[
            {
              icon: Clock,
              title: "Respon cepat",
              body: "Admin mengonfirmasi jadwal kunjungan melalui WhatsApp.",
            },
            {
              icon: ShieldCheck,
              title: "Harga jelas di awal",
              body: "Teknisi memberi estimasi sebelum mulai. Tanpa biaya tersembunyi.",
            },
            {
              icon: MessageCircle,
              title: "Lebih suka telepon?",
              body: `Hubungi ${site.phoneDisplay} kapan saja.`,
            },
          ].map((i) => (
            <div key={i.title} className="flex gap-4 rounded-lg border border-ink/10 p-5">
              <i.icon className="size-6 shrink-0 text-safety" strokeWidth={1.5} aria-hidden />
              <div>
                <p className="font-semibold text-ink">{i.title}</p>
                <p className="mt-1 text-sm text-ink/65">{i.body}</p>
              </div>
            </div>
          ))}
        </aside>
      </section>
    </>
  );
}
