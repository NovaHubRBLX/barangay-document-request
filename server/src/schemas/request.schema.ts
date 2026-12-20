import { z } from "zod";
import { listQuerySchema } from "./common.schema";

export const REQUEST_STATUSES = ["PENDING", "PROCESSING", "READY_FOR_PICKUP", "RELEASED", "REJECTED"] as const;

// Used when creating or editing a request
export const requestSchema = z.object({
  residentId: z.coerce.number().int().positive({ error: "Resident is required" }),
  documentTypeId: z.coerce.number().int().positive({ error: "Document type is required" }),
  purpose: z.string().trim().min(1, { error: "Purpose is required" }).max(255),
});

// Used when changing the status
export const statusSchema = z
  .object({
    status: z.enum(REQUEST_STATUSES, { error: "Invalid status" }),
    rejectionReason: z.string().trim().max(1000).optional(),
  })
  .refine((data) => data.status !== "REJECTED" || !!data.rejectionReason, {
    path: ["rejectionReason"],
    error: "Rejection reason is required when rejecting a request",
  });

// List query = search/page/limit + optional status filter
export const requestListQuerySchema = listQuerySchema.extend({
  status: z.enum(REQUEST_STATUSES, { error: "Invalid status" }).optional(),
});

export type RequestInput = z.infer<typeof requestSchema>;
export type StatusInput = z.infer<typeof statusSchema>;
export type RequestListQuery = z.infer<typeof requestListQuerySchema>;
