// In development the Vite proxy rewrites /api → backend, so base is "".
// In production (Vercel) we point directly to the Render backend URL.
const BASE = import.meta.env.VITE_BACKEND_URL ?? "";

const jsonHeaders = {
  "Content-Type": "application/json",
};

function buildHeaders(participantToken, participantName) {
  return {
    ...(participantToken ? { "x-participant-token": participantToken } : {}),
    ...(participantName ? { "x-participant-name": participantName } : {}),
  };
}

async function parseResponse(response) {
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.message || "Request failed");
  }

  return payload.data;
}

export async function fetchPolls() {
  const response = await fetch(`${BASE}/api/polls`);
  return parseResponse(response);
}

export async function fetchPoll(pollId, participantToken) {
  const response = await fetch(`${BASE}/api/polls/${pollId}`, {
    headers: buildHeaders(participantToken),
  });
  return parseResponse(response);
}

export async function fetchPollResults(pollId, participantToken) {
  const response = await fetch(`${BASE}/api/polls/${pollId}/results`, {
    headers: buildHeaders(participantToken),
  });
  return parseResponse(response);
}

export async function submitVote(pollId, optionId, participantName, participantToken) {
  const response = await fetch(`${BASE}/api/polls/${pollId}/votes`, {
    method: "POST",
    headers: {
      ...jsonHeaders,
      ...buildHeaders(participantToken, participantName),
    },
    body: JSON.stringify({ optionId }),
  });

  return parseResponse(response);
}
