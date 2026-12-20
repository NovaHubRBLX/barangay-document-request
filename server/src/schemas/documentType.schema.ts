import { z } from "zod";

export const documentTypeSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  description: z.string().trim().min(1, "Description is required"),
  fee: z.coerce.number({ error: "Fee must be a number" }).min(0, "Fee cannot be negative").max(99999999),
});

export type DocumentTypeInput = z.infer<typeof documentTypeSchema>;
