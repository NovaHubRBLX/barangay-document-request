import type { ReactNode } from "react";

interface Props {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

// Popup box used for the add / edit forms.
export default function Modal({ title, onClose, children }: Props) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="dialog wide" role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
}
