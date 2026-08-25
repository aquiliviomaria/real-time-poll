const NAME_KEY = "real-time-poll:participant-name";
const TOKEN_KEY = "real-time-poll:participant-token";

export function getStoredParticipantName() {
  return window.localStorage.getItem(NAME_KEY) || "";
}

export function storeParticipantName(name) {
  window.localStorage.setItem(NAME_KEY, name);
}

export function getParticipantToken() {
  let token = window.localStorage.getItem(TOKEN_KEY);

  if (!token) {
    token = window.crypto.randomUUID();
    window.localStorage.setItem(TOKEN_KEY, token);
  }

  return token;
}
