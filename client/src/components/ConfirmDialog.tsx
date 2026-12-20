import Modal from "./Modal";

interface Props {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ title, message, onConfirm, onCancel }: Props) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="mb-4 text-sm">{message}</p>
      <div className="flex justify-end gap-2">
        <button className="rounded border px-3 py-1.5 text-sm" onClick={onCancel}>
          Cancel
        </button>
        <button className="rounded bg-red-600 px-3 py-1.5 text-sm text-white" onClick={onConfirm}>
          Delete
        </button>
      </div>
    </Modal>
  );
}
