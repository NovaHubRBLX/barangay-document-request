import { Request, Response, NextFunction } from "express";
import { HttpError } from "../utils/HttpError";

// Runs when no route matched the URL.
export function notFound(req: Request, _res: Response, next: NextFunction): void {
  next(new HttpError(404, `Route ${req.method} ${req.originalUrl} not found`));
}
