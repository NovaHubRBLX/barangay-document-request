import { HttpError } from "./HttpError";

// Turns the :id from the URL into a number, or throws 400 if it is not valid.
export function parseId(value: string | string[] | undefined): number {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new HttpError(400, "ID must be a positive whole number");
  }
  return id;
}
