import express from "express";
import cors from "cors";
import helmet from "helmet";
import { getHealth } from "./controllers/healthController.js";
import { getApiInfo } from "./controllers/rootController.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFoundHandler } from "./middleware/notFoundHandler.js";
import { apiLimiter, voteLimiter } from "./middleware/rateLimiters.js";
import { pollRoutes } from "./routes/pollRoutes.js";
import { env } from "./config/env.js";

export function createApp() {
  const app = express();

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(
    cors({
      origin: env.CLIENT_URL,
      methods: ["GET", "POST"],
    }),
  );
  app.use(express.json());
  app.use("/api", apiLimiter);

  app.get("/", getApiInfo);
  app.get("/api/health", getHealth);
  app.use("/api/polls", voteLimiter, pollRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
