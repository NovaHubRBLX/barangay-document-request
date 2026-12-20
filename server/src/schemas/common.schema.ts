import { z } from "zod";

// Used by list endpoints: ?search=&page=&limit=
export const listQuerySchema = z.object({
  search: z.string().trim().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export type ListQuery = z.infer<typeof listQuerySchema>;
