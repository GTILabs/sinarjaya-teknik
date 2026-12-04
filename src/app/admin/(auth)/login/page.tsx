import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Masuk" };

export default function LoginPage() {
  return (
    <div className="grid min-h-screen place-items-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center gap-3">
          <Image src="/images/lst.png" alt="" width={44} height={44} />
          <div>
            <p className="font-display text-2xl font-bold text-ink uppercase">Admin Panel</p>
            <p className="font-mono text-[11px] tracking-widest text-ink/50 uppercase">
              Sinar Jaya Teknik
            </p>
          </div>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-ink/10">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
