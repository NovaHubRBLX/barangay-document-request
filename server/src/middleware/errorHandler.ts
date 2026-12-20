import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { HttpError } from "../utils/HttpError";
import { ErrorResponse } from "../types";

// The one place where every error becomes a JSON response.
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response<ErrorResponse>,
  _next: NextFunction
): void {
  if (err instanceof HttpError) {
    res.status(err.statusCode).json({ message: err.message, errors: err.errors });
    return;
  }

  if (err instanceof ZodError) {
    const errors = err.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));
    res.status(400).json({ message: "Validation failed", errors });
    return;
  }

  // Bad JSON body sent by the client
  if (err instanceof SyntaxError) {
    res.status(400).json({ message: "Invalid JSON body" });
    return;
  }

  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server" });
}
