import { io } from "socket.io-client";

let socket;

export function getSocket() {
  if (!socket) {
    // In production the Vite proxy is not available, so we connect directly
    // to the backend URL exposed via VITE_BACKEND_URL env var.
    const url = import.meta.env.VITE_BACKEND_URL ?? "";

    socket = io(url, {
      path: "/socket.io",
      transports: ["websocket", "polling"],
    });
  }

  return socket;
}
