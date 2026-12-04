import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
          <p
            className="font-display text-[8rem] leading-none font-extrabold text-ink/10 before:content-['404']"
            aria-hidden
          />
          <h1 className="font-display text-4xl font-bold text-ink uppercase">
            Halaman tidak ditemukan
          </h1>
          <p className="mt-3 text-ink/65">
            Halaman yang Anda cari mungkin sudah dipindah. Coba mulai dari beranda.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              href="/"
              className="rounded-md bg-safety px-6 py-3 font-semibold text-ink hover:bg-safety-bright"
            >
              Ke Beranda
            </Link>
            <Link
              href="/toko"
              className="rounded-md border border-ink/20 px-6 py-3 font-semibold text-ink"
            >
              Toko Sparepart
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
