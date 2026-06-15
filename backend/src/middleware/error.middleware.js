const ApiError = require("../utils/ApiError");

const databaseErrorMessages = {
  ER_ACCESS_DENIED_ERROR: "Database access was denied. Check DB_HOST, DB_USER, and DB_PASSWORD.",
  ER_BAD_DB_ERROR: "Database not found. Check DB_NAME.",
  ECONNREFUSED: "Database connection was refused. Check DB_HOST and DB_PORT.",
  ENOTFOUND: "Database host could not be resolved. Check DB_HOST.",
  ETIMEDOUT: "Database connection timed out. Check DB_HOST and DB_PORT.",
  SequelizeAccessDeniedError: "Database access was denied. Check DB_HOST, DB_USER, and DB_PASSWORD.",
  SequelizeConnectionError: "Database connection failed. Check DB_HOST, DB_USER, and DB_PASSWORD.",
  SequelizeHostNotFoundError: "Database host could not be resolved. Check DB_HOST.",
};

function getErrorCode(error) {
  return error?.code || error?.parent?.code || null;
}

function getErrorName(error) {
  return error?.name || error?.parent?.name || null;
}

function isDatabaseError(error) {
  const code = getErrorCode(error);
  const name = getErrorName(error);
  return Boolean(databaseErrorMessages[code] || databaseErrorMessages[name]);
}

function getPublicMessage(error) {
  if (error instanceof ApiError) {
    return error.message;
  }

  const code = getErrorCode(error);
  const name = getErrorName(error);
  const databaseMessage = databaseErrorMessages[code] || databaseErrorMessages[name];

  if (databaseMessage) {
    return databaseMessage;
  }

  if (process.env.NODE_ENV === "production") {
    return "Internal server error";
  }

  return error?.message || "Internal server error";
}

function notFoundHandler(req, _res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

function errorHandler(error, _req, res, _next) {
  const statusCode =
    error instanceof ApiError ? error.statusCode : error.statusCode || (isDatabaseError(error) ? 503 : 500);

  if (process.env.NODE_ENV !== "test") {
    // eslint-disable-next-line no-console
    console.error(error);
  }

  res.status(statusCode).json({
    success: false,
    message: getPublicMessage(error),
    errors: error.details || null,
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
