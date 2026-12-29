import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { User } from "../modules/model/user.model.js";
import jwt from "jsonwebtoken";
import { env } from "./env.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      callbackURL: env.GOOGLE_CALLBACK_URL,
      proxy: true,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value;
        if (!email) {
          return done(new Error("Google profile did not return an email"), null);
        }

        let user = await User.findOne({ email });

        if (!user) {
          const rawName = (profile.displayName || profile.name?.givenName || "Google User").trim();
          const safeName = rawName.length >= 2 ? rawName.slice(0, 50) : "Google User";
          user = await User.create({
            name: safeName,
            email,
            authProvider: "GOOGLE",
          });
        }

        const token = user.generateAuthToken();

        done(null, { user, token });

      } catch (err) {
        console.error("[GoogleStrategy Error]", err.message, err.stack);
        done(err, null);
      }
    }
  )
);

passport.serializeUser((data, done) => {
  done(null, data);
});

passport.deserializeUser((data, done) => {
  done(null, data);
});

export default passport;
