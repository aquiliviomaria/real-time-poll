import { Router } from "express";
import {
  createVote,
  getPoll,
  getPollCollection,
  getPollResultSnapshot,
} from "../controllers/pollController.js";
import { validateRequest } from "../middleware/validateRequest.js";
import {
  pollIdParamsSchema,
  voteBodySchema,
} from "../validators/pollValidators.js";

export const pollRoutes = Router();

pollRoutes.get("/", getPollCollection);
pollRoutes.get("/:id", validateRequest(pollIdParamsSchema, "params"), getPoll);
pollRoutes.get(
  "/:id/results",
  validateRequest(pollIdParamsSchema, "params"),
  getPollResultSnapshot,
);
pollRoutes.post(
  "/:id/votes",
  validateRequest(pollIdParamsSchema, "params"),
  validateRequest(voteBodySchema, "body"),
  createVote,
);
