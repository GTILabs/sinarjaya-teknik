"use client";

import { startTransition, useActionState } from "react";
import { Button } from "@heroui/react";
import { CheckCircle2, Save } from "lucide-react";
import { saveService, type ServiceFormState } from "@/app/admin/actions/services";
import { TextArea, TextInput } from "@/components/form-field";
import type { Service } from "@/lib/services";

export function ServiceForm({ service }: { service: Service }) {
  const [state, action, pending] = useActionState<ServiceFormState, FormData>(saveService, {});
  const fe = state.fieldErrors ?? {};

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2" noValidate>
      <input type="hidden" name="slug" value={service.slug} />
      <TextInput label="Nama layanan" name="name" defaultValue={service.name} error={fe.name} />
      <TextInput
        label="Biaya pengecekan (Rp)"
        name="checkFee"
        inputMode="numeric"
        defaultValue={service.checkFee}
        error={fe.checkFee}
        hint="Tampil sebagai “Cek mulai …”."
      />
      <TextInput
        label="Ringkasan"
        name="short"
        defaultValue={service.short}
        className="md:col-span-2"
      />
      <TextArea label="Deskripsi" name="description" rows={4} defaultValue={service.description} />
      <TextArea
        label="Keluhan yang ditangani"
        name="problems"
        rows={4}
        defaultValue={service.problems.join("\n")}
        hint="Satu keluhan per baris."
      />
      <div className="flex items-center gap-3 md:col-span-2">
        <Button type="submit" variant="primary" isPending={pending}>
          <Save className="size-4" aria-hidden /> Simpan
        </Button>
        {state.ok && !pending && (
          <span role="status" className="flex items-center gap-1 text-sm text-ink/70">
            <CheckCircle2 className="size-4 text-success" aria-hidden /> Tersimpan
          </span>
        )}
        {state.error && (
          <span role="alert" className="text-sm text-danger">
            {state.error}
          </span>
        )}
      </div>
    </form>
  );
}
