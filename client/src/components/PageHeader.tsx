import type { ReactNode } from "react";

interface Props {
  title: string;
  children?: ReactNode; // buttons shown on the right
}

export default function PageHeader({ title, children }: Props) {
  return (
    <div className="page-header">
      <h1>{title}</h1>
      <div className="actions">{children}</div>
    </div>
  );
}
