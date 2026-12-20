import axios, { AxiosError } from "axios";

// One axios instance used by every service file.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:4000/api",
});

interface ApiError {
  message: string;
  errors?: { field: string; message: string }[];
}

// Turns any error into one readable message for the user.
export function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data as ApiError | undefined;
    if (data?.errors?.length) {
      return data.errors.map((e) => e.message).join(", ");
    }
    if (data?.message) return data.message;
    if (!error.response) return "Cannot reach the server. Is it running?";
  }
  return "Something went wrong";
}
