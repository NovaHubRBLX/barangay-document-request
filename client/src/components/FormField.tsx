import type { ReactNode } from "react";

interface Props {
  label: string;
  error?: string;
  children: ReactNode;
}

// A label with its input inside. Shows the error under the input when there is one.
export default function FormField({ label, error, children }: Props) {
  return (
    <label className={error ? "field invalid" : "field"}>
      <span>{label}</span>
      {children}
      {error && <small>{error}</small>}
    </label>
  );
}
