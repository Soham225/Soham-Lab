import { z } from "zod";

export const fileSchema = z.object({
  file: z.string().min(1, "please upload a file"),
});
