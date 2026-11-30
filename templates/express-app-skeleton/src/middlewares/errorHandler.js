import { env } from "../config/env.js";

export function notFoundHandler(req, res, next) {
  res.status(404).json({
    success: false,
    error: {
      code: "NOT_FOUND",
      message: `Route ${req.method} ${req.originalUrl} not found`,
    },
  });
}

export function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const code = err.code || "INTERNAL_ERROR";
  const message =
    status === 500 && env.nodeEnv === "production"
      ? "Internal Server Error"
      : err.message || "Internal Server Error";

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({
    success: false,
    error: {
      code,
      message,
      ...(env.nodeEnv !== "production" && err.stack
        ? { stack: err.stack }
        : {}),
    },
  });
}
