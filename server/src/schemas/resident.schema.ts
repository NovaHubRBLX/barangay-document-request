import { z } from "zod";

export const residentSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(100),
  lastName: z.string().trim().min(1, "Last name is required").max(100),
  birthDate: z.coerce
    .date({ error: "Birth date must be a valid date" })
    .refine((d) => d <= new Date(), "Birth date cannot be in the future"),
  address: z.string().trim().min(1, "Address is required").max(255),
  contactNumber: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{7,20}$/, "Contact number must be 7-20 digits"),
});

export type ResidentInput = z.infer<typeof residentSchema>;
