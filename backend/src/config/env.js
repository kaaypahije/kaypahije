const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

function firstDefined(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== "");
}

function isLoopbackHost(value) {
  const normalized = String(value || "").trim().toLowerCase();
  return normalized === "localhost" || normalized === "127.0.0.1" || normalized === "::1";
}

function parseOriginList(value) {
  return String(value || "")
    .split(",")
    .map((item) => item.trim().replace(/^CORS_ORIGIN\s*=\s*/i, ""))
    .map((item) => item.replace(/\/+$/, ""))
    .filter(Boolean);
}

const nodeEnv = process.env.NODE_ENV || "development";
const defaultUploadsDir = path.resolve(process.cwd(), "uploads");
const rawDbHost = firstDefined(process.env.DB_HOST, process.env.MYSQLHOST) || "127.0.0.1";
const mysqlHost = firstDefined(process.env.MYSQLHOST);
const dbHost =
  nodeEnv === "production" && isLoopbackHost(rawDbHost) && mysqlHost && !isLoopbackHost(mysqlHost)
    ? mysqlHost
    : rawDbHost;

if (nodeEnv === "production" && isLoopbackHost(rawDbHost)) {
  // Keep this visible in hosting logs because loopback hosts often cause
  // confusing login failures on deployed MySQL apps.
  console.warn(
    `[config] DB_HOST is set to ${rawDbHost} in production. Confirm it matches the database host from your hosting panel.`,
  );
}

const corsOrigin =
  process.env.CORS_ORIGIN ||
  "https://kaypahije.com,https://www.kaypahije.com,http://localhost:5173,http://localhost:5000";

const env = {
  nodeEnv,
  port: Number(process.env.PORT || 5000),
  db: {
    host: dbHost,
    port: Number(firstDefined(process.env.DB_PORT, process.env.MYSQLPORT) || 3306),
    name: firstDefined(process.env.DB_NAME, process.env.MYSQLDATABASE) || "kaypahije",
    user: firstDefined(process.env.DB_USER, process.env.MYSQLUSER) || "root",
    password: firstDefined(process.env.DB_PASSWORD, process.env.MYSQLPASSWORD) || "root",
  },
  jwt: {
    secret: process.env.JWT_SECRET || "change_this_to_a_long_random_secret",
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  },
  corsOrigin,
  corsOrigins: parseOriginList(corsOrigin),
  uploadsDir: path.resolve(process.cwd(), process.env.UPLOADS_DIR || defaultUploadsDir),
};

module.exports = env;
