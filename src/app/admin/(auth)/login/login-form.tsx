"use client";

import { useActionState } from "react";
import { Button } from "@heroui/react";
import { LogIn } from "lucide-react";
import { login, type LoginState } from "@/app/admin/actions/auth";
import { TextInput } from "@/components/form-field";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="space-y-4">
      <TextInput
        label="Password admin"
        name="password"
        type="password"
        required
        autoComplete="current-password"
        autoFocus
      />
      {state.error && (
        <p role="alert" className="rounded-md bg-danger/10 px-3 py-2 text-sm text-danger">
          {state.error}
        </p>
      )}
      <Button type="submit" variant="primary" fullWidth isPending={pending}>
        <LogIn className="size-4" aria-hidden />
        Masuk
      </Button>
    </form>
  );
}
