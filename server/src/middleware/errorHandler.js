import { ZodError } from "zod";
import { AppError } from "../utils/AppError.js";

export function errorHandler(error, _request, response, _next) {
  if (error instanceof ZodError) {
    response.status(400).json({
      success: false,
      message: "Dados inv&aacute;lidos",
      errors: error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  if (error instanceof AppError) {
    response.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
    return;
  }

  console.error("Unhandled error", error);

  response.status(500).json({
    success: false,
    message: "Internal server error",
  });
}
