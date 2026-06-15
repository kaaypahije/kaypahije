const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const env = require("./config/env");
const apiRoutes = require("./routes");
const { handleMulterErrors } = require("./middleware/upload.middleware");
const { notFoundHandler, errorHandler } = require("./middleware/error.middleware");

const app = express();
const allowedOrigins = new Set(env.corsOrigins);

function isAllowedOrigin(origin) {
  if (!origin) {
    return true;
  }

  if (allowedOrigins.has("*") || allowedOrigins.has(origin)) {
    return true;
  }

  try {
    const { hostname, protocol } = new URL(origin);
    const isSecureKayPahije =
      protocol === "https:" && (hostname === "kaypahije.com" || hostname === "www.kaypahije.com");
    const isLocalDev =
      ["localhost", "127.0.0.1"].includes(hostname) &&
      (protocol === "http:" || protocol === "https:");

    return isSecureKayPahije || isLocalDev;
  } catch (_error) {
    return false;
  }
}

const corsOptions = {
  origin(origin, callback) {
    if (isAllowedOrigin(origin)) {
      callback(null, true);
      return;
    }

    console.warn(`[cors] Blocked origin: ${origin}`);
    callback(new Error(`CORS origin not allowed: ${origin}`));
  },
  credentials: true,
};

app.use(
  helmet({
    crossOriginResourcePolicy: false,
  }),
);
app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use(morgan("dev"));
app.use(express.json({ limit: "8mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(
  "/uploads",
  express.static(env.uploadsDir, {
    setHeaders: (res) => {
      res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    },
  }),
);

app.use("/api", apiRoutes);

app.use(handleMulterErrors);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
