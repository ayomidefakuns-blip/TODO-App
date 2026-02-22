const express = require("express");
const router = express.Router();
const { requireAuth } = require("../middleware/auth");
const asyncHandler = require("../middleware/asyncHandler");
const todoController = require("../controllers/todoController");

router.get("/todos", requireAuth, asyncHandler(todoController.getTodos));
router.post("/todos", requireAuth, asyncHandler(todoController.createTodo));
router.post("/todos/:id/complete", requireAuth, asyncHandler(todoController.completeTodo));
router.post("/todos/:id/delete", requireAuth, asyncHandler(todoController.deleteTodo));

module.exports = router;