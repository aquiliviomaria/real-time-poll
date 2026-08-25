export function sanitizeParticipantName(value) {
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
}

export function validateParticipantName(value) {
  const sanitized = sanitizeParticipantName(value);

  if (sanitized.length < 2) {
    return "O nome deve ter pelo menos 2 caracteres.";
  }

  if (sanitized.length > 30) {
    return "O nome deve ter no maximo 30 caracteres.";
  }

  return "";
}
