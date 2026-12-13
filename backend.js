import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import session from "express-session";
import passport from "./config/passport.js";
import mongoDB from "./db/mongoDB.js";
import authRouter from "./routes/auth.js";
import eventsRouter from "./routes/events.js";

const PORT = process.env.PORT || 3000;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.join(__dirname, "frontend", "dist");

const app = express();

app.use(express.json());

app.use(
  session({
    secret:
      process.env.SESSION_SECRET || crypto.randomBytes(32).toString("hex"),
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: true, /** Set to true in production with HTTPS */ 
      httpOnly: true,
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000, 
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/api/auth", authRouter);
app.use("/api/events", eventsRouter);
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use(express.static(FRONTEND_DIST));
app.get("*splat", (req, res) => {
  res.sendFile(path.join(FRONTEND_DIST, "index.html"));
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Request body is not valid JSON." });
  }
  console.error(`${req.method} ${req.originalUrl} failed:`, error);
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, (startError) => {
  if (startError) {
    console.error(`Could not start on port ${PORT}:`, startError.message);
    process.exit(1);
  }
  console.log(`Server is running on http://localhost:${PORT}`);
  if (!fs.existsSync(path.join(FRONTEND_DIST, "index.html"))) {
    console.warn(
      "The frontend has not been built yet. Run `npm run build` inside frontend/."
    );
  }
  mongoDB
    .ensureIndexes()
    .catch((error) => console.error("Could not reach MongoDB:", error.message));
});
