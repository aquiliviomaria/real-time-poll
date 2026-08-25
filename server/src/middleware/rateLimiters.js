import rateLimit from "express-rate-limit";
import { env } from "../config/env.js";

const defaultHandler = (_request, response) => {
  response.status(429).json({
    success: false,
    message: "Too many requests, please try again later",
  });
};

export const apiLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: env.RATE_LIMIT_MAX_REQUESTS * 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: defaultHandler,
});

export const voteLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: env.RATE_LIMIT_MAX_REQUESTS,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (request) => request.method !== "POST",
  handler: defaultHandler,
});
