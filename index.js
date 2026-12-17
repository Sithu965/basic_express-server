const express = require("express");
const path = require("path");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const { logger, errorLogger } = require("./middleware/logEvent");
const verifyJWT = require("./middleware/verifyJWT");
const credentials = require("./middleware/credentials");

const { corsOption } = require("./config/corsOption");
const dbConnect = require("./config/dbConnect");

const mongoose = require("mongoose");

const app = express();

const PORT = process.env.PORT || 3500;

/**
 * Load environment variables from .env file, where API keys and passwords are configured.
 */
try {
  process.loadEnvFile(".env");
} catch (err) {
  if (err && err.code === "ENOENT") {
    console.log(
      "No .env file found. This is OK if the required environment variables are already set in your environment.",
    );
  } else {
    console.error("Error loading .env file:", err);
  }
}

// Connect to MongoDB
dbConnect();

// custom logevents middleware
app.use(logger);

// Handle options credentials check - before CORS!
// and fetch cookies credentials requirement
app.use(credentials);

// Cross-Origin Access Implementation
app.use(cors(corsOption));

// middleware for processing form data
app.use(express.urlencoded({ extended: false }));

// middleware for processing json data
app.use(express.json());

// middleware for cookies
app.use(cookieParser());

// middleware for static file
app.use("/", express.static(path.join(__dirname, "/public")));

// Routes
app.use("/", require("./routes/root"));
app.use("/subdir", require("./routes/subdir"));
app.use("/auth", require("./routes/api/auth"));
app.use("/register", require("./routes/api/register"));
app.use("/refresh", require("./routes/api/refresh"));
app.use("/logout", require("./routes/api/logout"));
app.use(verifyJWT);
app.use("/employees", require("./routes/api/employees"));

app.all("*", (req, res) => {
  res.status(404);
  if (req.accepts("html")) {
    res.sendFile(path.join(__dirname, "views", "404.html"));
  } else if (req.accepts("json")) {
    res.json({ error: "404 Not Found" });
  } else {
    res.type("txt").send("404 Not Found");
  }
});

// custom error Handler middleware
app.use(errorLogger);

mongoose.connection.on("error", (err) => {
  console.log("MongoDB connection error. Please make sure MongoDB is running.");
  process.exit(1);
});

mongoose.connection.once("open", () => {
  console.log("Connected to MongoDB");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
