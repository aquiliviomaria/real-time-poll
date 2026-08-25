import { z } from "zod";

export const pollIdParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const voteBodySchema = z.object({
  optionId: z.coerce.number().int().positive(),
});
