import { useId } from "react";

export const inputClass =
  "w-full rounded-md border border-ink/15 bg-white px-3.5 py-2.5 text-ink placeholder:text-ink/35 transition-colors outline-none focus:border-safety focus:ring-2 focus:ring-safety/25";

type BaseProps = {
  label: string;
  hint?: string;
  className?: string;
};

export function Field({
  label,
  hint,
  className,
  children,
}: BaseProps & { children: (id: string) => React.ReactNode }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {children(id)}
      {hint && <p className="mt-1 text-xs text-ink/50">{hint}</p>}
    </div>
  );
}

export function TextInput({
  label,
  hint,
  className,
  ...props
}: BaseProps & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Field label={label} hint={hint} className={className}>
      {(id) => <input id={id} className={inputClass} {...props} />}
    </Field>
  );
}

export function TextArea({
  label,
  hint,
  className,
  ...props
}: BaseProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Field label={label} hint={hint} className={className}>
      {(id) => <textarea id={id} rows={3} className={inputClass} {...props} />}
    </Field>
  );
}

export function SelectInput({
  label,
  hint,
  className,
  children,
  ...props
}: BaseProps & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Field label={label} hint={hint} className={className}>
      {(id) => (
        <select id={id} className={inputClass} {...props}>
          {children}
        </select>
      )}
    </Field>
  );
}
