import express from "express";
import passport from "passport";
import { signup, login, getMe } from "./auth.controller.js";
import { authenticate } from "../../common/middleware/auth.middleware.js";
import { env } from "../../config/env.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", authenticate, getMe);

/* GOOGLE LOGIN START */
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

const getPrimaryFrontendUrl = () => {
  const firstUrl = (env.FRONTEND_URL || "http://localhost:5173")
    .split(",")
    .map((url) => url.trim().replace(/\/$/, ""))
    .find(Boolean);
  return firstUrl || "http://localhost:5173";
};

/* GOOGLE CALLBACK */
router.get(
  "/google/callback",
  (req, res, next) => {
    const frontendUrl = getPrimaryFrontendUrl();
    passport.authenticate("google", { session: false }, (err, data, info) => {
      if (err || !data?.token) {
        console.error("[Google Callback Error]", err?.message || info || "No user returned", err?.oauthError || "");
        return res.redirect(`${frontendUrl}/login?error=google_failed`);
      }
      req.user = data;
      next();
    })(req, res, next);
  },
  (req, res) => {
    const token = req.user.token;
    const frontendUrl = getPrimaryFrontendUrl();
    res.redirect(`${frontendUrl}/auth/callback?token=${token}`);
  }
);

export default router;


