interface Props {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

// Asks "are you sure?" before deleting something.
export default function ConfirmDialog({ title, message, onConfirm, onCancel }: Props) {
  return (
    <div className="overlay">
      <div className="dialog" role="alertdialog" aria-label={title}>
        <h2>{title}</h2>
        <p>{message}</p>
        <div className="actions">
          <button className="btn" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn danger" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
