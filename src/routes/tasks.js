const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { body, param, validationResult } = require("express-validator");

let tasks = [
  { id: 1, title: "Set up project", status: "done", priority: "high", createdAt: new Date().toISOString() },
  { id: 2, title: "Write tests", status: "pending", priority: "medium", createdAt: new Date().toISOString() },
];
let nextId = 3;

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

router.get("/", auth, (req, res) => {
  let result = [...tasks];
  if (req.query.status) result = result.filter(t => t.status === req.query.status);
  if (req.query.priority) result = result.filter(t => t.priority === req.query.priority);
  res.json({ count: result.length, tasks: result });
});

router.get("/:id", auth, param("id").isInt(), validate, (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

router.post("/", auth, body("title").notEmpty().trim(), body("status").optional().isIn(["pending","in-progress","done"]), body("priority").optional().isIn(["low","medium","high"]), validate, (req, res) => {
  const task = { id: nextId++, title: req.body.title, status: req.body.status || "pending", priority: req.body.priority || "medium", createdAt: new Date().toISOString() };
  tasks.push(task);
  res.status(201).json(task);
});

router.put("/:id", auth, param("id").isInt(), validate, (req, res) => {
  const idx = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Task not found" });
  tasks[idx] = { ...tasks[idx], ...req.body, id: tasks[idx].id };
  res.json(tasks[idx]);
});

router.delete("/:id", auth, param("id").isInt(), validate, (req, res) => {
  const idx = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Task not found" });
  tasks.splice(idx, 1);
  res.json({ message: "Task deleted" });
});

module.exports = router;
