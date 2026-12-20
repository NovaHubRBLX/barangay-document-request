interface Props {
  type?: "error" | "success";
  message: string;
}

export default function Alert({ type = "error", message }: Props) {
  const style =
    type === "error"
      ? "border-red-300 bg-red-50 text-red-700"
      : "border-green-300 bg-green-50 text-green-700";
  return <div className={`mb-4 rounded border px-3 py-2 text-sm ${style}`}>{message}</div>;
}
