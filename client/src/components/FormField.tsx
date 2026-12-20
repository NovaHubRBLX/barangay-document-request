import type { ReactNode } from "react";

interface Props {
  label: string;
  children: ReactNode;
}

// A label on top of an input. Use together with the `inputClass` style.
export default function FormField({ label, children }: Props) {
  return (
    <label className="mb-3 block text-sm">
      <span className="mb-1 block font-medium">{label}</span>
      {children}
    </label>
  );
}

export const inputClass =
  "w-full rounded border border-slate-300 bg-white px-3 py-1.5 text-sm";
