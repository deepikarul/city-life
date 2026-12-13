import express from "express";
import bcrypt from "bcrypt";
import passport from "../config/passport.js";
import mongoDB from "../db/mongoDB.js";

const authRouter = express.Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_BYTES = 72;
const BCRYPT_ROUNDS = 10;

authRouter.get("/me", (req, res) => {
  res.json({ user: req.isAuthenticated() ? req.user : null });
});

authRouter.post("/register", async (req, res, next) => {
  const email =
    typeof req.body?.email === "string"
      ? req.body.email.trim().toLowerCase()
      : "";
  const password =
    typeof req.body?.password === "string" ? req.body.password : "";

  if (!EMAIL_PATTERN.test(email)) {
    return res
      .status(400)
      .json({ error: "Please enter a valid email address." });
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return res.status(400).json({
      error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`,
    });
  }
  if (Buffer.byteLength(password, "utf8") > MAX_PASSWORD_BYTES) {
    return res.status(400).json({ error: "That password is too long." });
  }

  let user;
  try {
    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    user = await mongoDB.createUser({ email, passwordHash });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ error: "An account with that email already exists." });
    }
    return next(error);
  }

  req.login(user, (error) => {
    if (error) {
      return next(error);
    }
    res.status(201).json({ user });
  });
});

authRouter.post("/login", (req, res, next) => {
  passport.authenticate("local", (error, user, info) => {
    if (error) {
      return next(error);
    }
    if (!user) {
      return res
        .status(401)
        .json({ error: info?.message ?? "User or password incorrect" });
    }
    req.login(user, (loginError) => {
      if (loginError) {
        return next(loginError);
      }
      res.json({ user });
    });
  })(req, res, next);
});

authRouter.post("/logout", (req, res, next) => {
  req.logout((error) => {
    if (error) {
      return next(error);
    }
    res.clearCookie("connect.sid");
    res.status(204).end();
  });
});

export default authRouter;
