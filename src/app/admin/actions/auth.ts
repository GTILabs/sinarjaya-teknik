"use server";

import { redirect } from "next/navigation";
import { adminConfigured, checkPassword, createSession, destroySession } from "@/lib/auth";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  if (!adminConfigured()) {
    return { error: "Admin belum dikonfigurasi: environment variable ADMIN_PASSWORD belum diatur." };
  }
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 800)); // perlambat tebak-tebakan
    return { error: "Password salah." };
  }
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}
