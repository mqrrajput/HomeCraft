const { createServer } = require("node:http");
const { readFileSync, mkdirSync } = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");

const root = __dirname;
const databasePath = path.resolve(process.env.DATABASE_PATH || path.join(root, "data", "reviews.sqlite"));
mkdirSync(path.dirname(databasePath), { recursive: true });

const database = new DatabaseSync(databasePath);
database.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    location TEXT NOT NULL,
    service TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    text TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  );
`);

const getReviews = database.prepare(`
  SELECT id, name, location, service, rating, text, created_at AS createdAt
  FROM reviews ORDER BY id DESC
`);
const addReview = database.prepare(`
  INSERT INTO reviews (name, location, service, rating, text)
  VALUES (?, ?, ?, ?, ?)
  RETURNING id, name, location, service, rating, text, created_at AS createdAt
`);

const allowedLocations = new Set([
  "Abu Dhabi", "Ajman", "Dubai", "Fujairah", "Ras Al Khaimah", "Sharjah", "Umm Al Quwain",
]);
const allowedServices = new Set([
  "Glass Works", "Aluminium Works", "Carpentry & Wood Works", "Interior Design", "Exterior Design",
  "Tile Works", "Plumbing & Sanitary", "Electrical Services", "Maintenance Services",
  "Renovation & Construction", "AMC Services", "Other",
]);
const rateLimit = new Map();
const rateLimitWindowMs = 15 * 60 * 1000;
const maxPostsPerWindow = 5;
const maxRequestBytes = 10 * 1024;

setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of rateLimit) {
    if (now >= entry.resetAt) rateLimit.delete(ip);
  }
}, rateLimitWindowMs).unref();

const staticFiles = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/styles.css", ["styles.css", "text/css; charset=utf-8"]],
  ["/script.js", ["script.js", "text/javascript; charset=utf-8"]],
]);

function sendJson(response, status, data) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(JSON.stringify(data));
}

async function readJsonBody(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxRequestBytes) {
      const error = new Error("Review submission is too large.");
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    const error = new Error("Please submit a valid review.");
    error.statusCode = 400;
    throw error;
  }
}

function validateReview(review) {
  if (!review || typeof review !== "object" || Array.isArray(review)) return "Please submit a valid review.";
  if (typeof review.name !== "string" || review.name.trim().length < 1 || review.name.trim().length > 80) {
    return "Enter a name of 1 to 80 characters.";
  }
  if (!allowedLocations.has(review.location)) return "Choose a valid UAE emirate.";
  if (!allowedServices.has(review.service)) return "Choose a valid service.";
  if (!Number.isInteger(review.rating) || review.rating < 1 || review.rating > 5) return "Choose a rating from 1 to 5.";
  if (typeof review.text !== "string" || review.text.trim().length < 5 || review.text.trim().length > 1000) {
    return "Write a review between 5 and 1,000 characters.";
  }
  if (review.consent !== true) return "Consent is required to publish your name and review.";
  return null;
}

function isRateLimited(request) {
  const ip = request.socket.remoteAddress || "unknown";
  const now = Date.now();
  const current = rateLimit.get(ip);
  if (!current || now >= current.resetAt) {
    rateLimit.set(ip, { count: 1, resetAt: now + rateLimitWindowMs });
    return false;
  }
  if (current.count >= maxPostsPerWindow) return true;
  current.count += 1;
  return false;
}

async function handleRequest(request, response) {
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  response.setHeader("X-Frame-Options", "DENY");

  const url = new URL(request.url, "http://localhost");
  if (url.pathname === "/api/reviews") {
    if (request.method === "GET") return sendJson(response, 200, getReviews.all());
    if (request.method !== "POST") {
      response.setHeader("Allow", "GET, POST");
      return sendJson(response, 405, { error: "Method not allowed." });
    }
    if (!request.headers["content-type"]?.startsWith("application/json")) {
      return sendJson(response, 415, { error: "Send review details as JSON." });
    }
    if (isRateLimited(request)) return sendJson(response, 429, { error: "Too many reviews submitted. Please try again later." });

    try {
      const review = await readJsonBody(request);
      const validationError = validateReview(review);
      if (validationError) return sendJson(response, 400, { error: validationError });
      const saved = addReview.get(review.name.trim(), review.location, review.service, review.rating, review.text.trim());
      return sendJson(response, 201, saved);
    } catch (error) {
      if (!response.destroyed && !response.headersSent) {
        return sendJson(response, error.statusCode || 400, { error: error.message || "Unable to save review." });
      }
      return undefined;
    }
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    response.setHeader("Allow", "GET, HEAD");
    return sendJson(response, 405, { error: "Method not allowed." });
  }
  const file = staticFiles.get(url.pathname);
  if (!file) return sendJson(response, 404, { error: "Not found." });
  const [filename, contentType] = file;
  response.writeHead(200, { "Content-Type": contentType, "Cache-Control": "no-cache" });
  if (request.method === "HEAD") return response.end();
  response.end(readFileSync(path.join(root, filename)));
}

const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 3000);
const server = createServer((request, response) => {
  handleRequest(request, response).catch(() => {
    if (!response.headersSent && !response.destroyed) sendJson(response, 500, { error: "Internal server error." });
  });
});

server.listen(port, host, () => {
  console.log(`PrimeCraft site and review API listening at http://${host}:${port}`);
});

function shutdown() {
  server.close(() => {
    database.close();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);