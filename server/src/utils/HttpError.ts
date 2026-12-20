import { FieldError } from "../types";

// An error with an HTTP status code, e.g. new HttpError(404, "Not found").
export class HttpError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public errors?: FieldError[]
  ) {
    super(message);
  }
}
