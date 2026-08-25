import http from "node:http";
import { Server } from "socket.io";
import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { registerPollSocketHandlers } from "./sockets/registerPollSocketHandlers.js";

const app = createApp();
const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: env.CLIENT_URL,
    methods: ["GET", "POST"],
  },
});

app.locals.io = io;
registerPollSocketHandlers(io);

httpServer.listen(env.PORT, () => {
  console.info(`Server listening on port ${env.PORT}`);
});
