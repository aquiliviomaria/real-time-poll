import { parseParticipantName } from "../utils/participantName.js";
import {
  getActivitySnapshot,
  getPresenceSnapshot,
  identifySocket,
  registerSocket,
  removeSocket,
} from "./presenceStore.js";

export function registerPollSocketHandlers(io) {
  io.on("connection", (socket) => {
    const presence = registerSocket(socket.id);

    socket.emit("system:ready", {
      message: "Socket.IO server connected",
    });
    socket.emit("presence:update", presence);
    socket.emit("poll:activity_snapshot", getActivitySnapshot());
    io.emit("presence:update", getPresenceSnapshot());

    socket.on("user:joined", (payload = {}) => {
      try {
        const name = parseParticipantName(payload.name);
        const result = identifySocket(socket.id, name);

        if (!result) {
          return;
        }

        io.emit("presence:update", result.presence);
        io.emit("poll:activity", result.activity);
      } catch (_error) {
        socket.emit("presence:error", {
          message: "Nome invalido para esta sessao",
        });
      }
    });

    socket.on("disconnect", () => {
      const result = removeSocket(socket.id);

      io.emit("presence:update", result.presence);

      if (result.activity) {
        io.emit("poll:activity", result.activity);
      }

      socket.removeAllListeners();
    });
  });
}
