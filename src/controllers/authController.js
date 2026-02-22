const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

function signToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

exports.getSignup = (req, res) => res.render("signup", { error: null });
exports.getLogin = (req, res) => res.render("login", { error: null });

exports.postSignup = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || username.trim().length < 3)
      return res.status(400).render("signup", { error: "Username too short" });

    if (!password || password.length < 6)
      return res.status(400).render("signup", { error: "Password too short" });

    const exists = await User.findOne({ username: username.trim() });
    if (exists)
      return res.status(400).render("signup", { error: "Username already taken" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username: username.trim(), passwordHash });

    const token = signToken(user._id);
    res.cookie("token", token, { httpOnly: true });
    return res.redirect("/todos");
  } catch (e) {
    return res.status(500).render("signup", { error: "Something went wrong" });
  }
};

exports.postLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username: username?.trim() });
    if (!user) return res.status(400).render("login", { error: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(400).render("login", { error: "Invalid credentials" });

    const token = signToken(user._id);
    res.cookie("token", token, { httpOnly: true });
    return res.redirect("/todos");
  } catch (e) {
    return res.status(500).render("login", { error: "Something went wrong" });
  }
};

exports.logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};