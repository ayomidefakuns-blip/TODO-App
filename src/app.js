const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");

const authRoutes = require("./routes/authRoutes");
const todoRoutes = require("./routes/todoRoutes");

const app = express();

app.use(morgan("dev"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => res.redirect("/login"));

app.use(authRoutes);
app.use(todoRoutes);

app.use((req, res) => res.status(404).send("404 Not Found"));

app.use((err, req, res, next) => {
  console.error("💥 ERROR:", err);
  res.status(500).send("Server error");
});

module.exports = app;