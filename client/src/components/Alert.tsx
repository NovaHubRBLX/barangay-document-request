interface Props {
  type?: "success" | "error";
  message: string;
}

// Red box for errors, green box for success messages.
export default function Alert({ type = "error", message }: Props) {
  return (
    <div className={type === "success" ? "alert success" : "alert"} role={type === "error" ? "alert" : "status"}>
      {message}
    </div>
  );
}
