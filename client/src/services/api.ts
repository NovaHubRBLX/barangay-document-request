const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

interface ApiErrorBody {
  message?: string;
  errors?: { field: string; message: string }[];
}

// Error thrown when the server answers with a non-2xx status.
export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

// Builds the full URL and adds the query string (skips empty values).
function buildUrl(path: string, params?: object): string {
  const url = new URL(BASE_URL + path);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url.toString();
}

// One fetch helper used by every service file.
async function request<T>(method: string, path: string, body?: unknown, params?: object): Promise<T> {
  const res = await fetch(buildUrl(path, params), {
    method,
    headers: body !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  // 204 No Content (e.g. after a delete) has no body to read.
  const data: unknown = res.status === 204 ? undefined : await res.json().catch(() => undefined);

  if (!res.ok) {
    const error = data as ApiErrorBody | undefined;
    const message = error?.errors?.length
      ? error.errors.map((e) => e.message).join(", ")
      : error?.message ?? "Something went wrong";
    throw new ApiError(res.status, message);
  }

  return data as T;
}

export const api = {
  get: <T>(path: string, params?: object) => request<T>("GET", path, undefined, params),
  post: <T>(path: string, body: unknown) => request<T>("POST", path, body),
  put: <T>(path: string, body: unknown) => request<T>("PUT", path, body),
  patch: <T>(path: string, body: unknown) => request<T>("PATCH", path, body),
  delete: (path: string) => request<void>("DELETE", path),
};

// Turns any error into one readable message for the user.
export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  // fetch throws a TypeError when the server cannot be reached.
  if (error instanceof TypeError) return "Cannot reach the server. Is it running?";
  return "Something went wrong";
}
