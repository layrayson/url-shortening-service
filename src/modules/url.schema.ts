import { z } from "zod";

export const createUrlSchema = z.object({
  original: z.string().url(),
});
export const updateUrlSchema = z.object({
  original: z.string().url(),
});
