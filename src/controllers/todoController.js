const Todo = require("../models/Todo");

exports.getTodos = async (req, res) => {
  const filter = req.query.filter || "all";

  const query = { user: req.userId, status: { $ne: "deleted" } };
  if (filter === "pending") query.status = "pending";
  if (filter === "completed") query.status = "completed";

  const todos = await Todo.find(query).sort({ createdAt: -1 });
  res.render("todos", { todos, filter });
};

exports.createTodo = async (req, res) => {
  const title = req.body.title?.trim();
  if (!title || title.length < 2) return res.redirect("/todos");

  await Todo.create({ title, user: req.userId });
  res.redirect("/todos");
};

exports.completeTodo = async (req, res) => {
  const { id } = req.params;
  await Todo.updateOne({ _id: id, user: req.userId }, { status: "completed" });
  res.redirect("/todos");
};

exports.deleteTodo = async (req, res) => {
  const { id } = req.params;
  await Todo.updateOne({ _id: id, user: req.userId }, { status: "deleted" });
  res.redirect("/todos");
};