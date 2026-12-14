import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcrypt";
import mongoDB from "../db/mongoDB.js";

// Compared against when the email is unknown, so a wrong email and a wrong
// password take the same time and the response does not reveal which it was.
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 10);

const strategy = new LocalStrategy(
  { usernameField: "email", passwordField: "password" },
  async (email, password, done) => {
    try {
      const found = await mongoDB.findUserByEmail(email.trim().toLowerCase());
      const isValidPassword = await bcrypt.compare(
        password,
        found ? found.passwordHash : DUMMY_HASH,
      );

      if (!found || !isValidPassword) {
        return done(null, false, { message: "User or password incorrect" });
      }

      const { passwordHash, ...user } = found; // eslint-disable-line no-unused-vars
      return done(null, user);
    } catch (error) {
      return done(error);
    }
  },
);

passport.use(strategy);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    // `false` (not an error) drops the session if the account no longer exists.
    const user = await mongoDB.findUserById(id);
    done(null, user ?? false);
  } catch (error) {
    done(error);
  }
});

export default passport;
