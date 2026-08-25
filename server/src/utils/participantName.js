import { z } from "zod";

function sanitizeParticipantName(value) {
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
}

const participantNameSchema = z
  .string()
  .transform((value) => sanitizeParticipantName(value))
  .pipe(z.string().min(2).max(30));

export function parseParticipantName(value) {
  return participantNameSchema.parse(value);
}

export function tryParseParticipantName(value) {
  const result = participantNameSchema.safeParse(value);
  return result.success ? result.data : null;
}
