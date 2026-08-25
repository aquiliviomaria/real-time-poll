import { z } from "zod";

const participantTokenSchema = z
  .string()
  .trim()
  .min(16)
  .max(80)
  .regex(/^[a-zA-Z0-9-]+$/);

export function parseParticipantToken(value) {
  return participantTokenSchema.parse(value);
}

export function tryParseParticipantToken(value) {
  const result = participantTokenSchema.safeParse(value);
  return result.success ? result.data : null;
}
