require("dotenv").config();
const express = require("express");
const cors = require("cors");
const passport = require("passport");
const session = require("express-session");

const app = express();
const PORT = process.env.PORT || 2000;

const connectDB = require("./config/db");

// Middlewares
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));

// Session setup (needed for Google login)
app.use(session({
  secret: process.env.SESSION_SECRET || "momo_secret",
  resave: false,
  saveUninitialized: false,
}));

// Passport setup
app.use(passport.initialize());
app.use(passport.session());

app.use("/", require("./routes/main"));

connectDB();

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
