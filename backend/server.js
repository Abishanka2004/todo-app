const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 4000;
const DATA_FILE = path.join(__dirname, "data", "todos.json");

app.use(cors());
app.use(express.json());

// --- File helpers ---

function readTodos() {
  if (!fs.existsSync(DATA_FILE)) return [];
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw || "[]");
}

function writeTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
}

// --- Routes ---

// GET /todos  — list all todos (supports ?completed=true/false filter)
app.get("/todos", (req, res) => {
  let todos = readTodos();
  const { completed, priority } = req.query;
  if (completed !== undefined) {
    todos = todos.filter(t => String(t.completed) === completed);
  }
  if (priority) {
    todos = todos.filter(t => t.priority === priority);
  }
  res.json(todos);
});

// GET /todos/:id  — get a single todo
app.get("/todos/:id", (req, res) => {
  const todos = readTodos();
  const todo = todos.find(t => t.id === req.params.id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});

// POST /todos  — create a new todo
app.post("/todos", (req, res) => {
  const { title, description, priority, dueDate, tags } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }
  const todos = readTodos();
  const newTodo = {
    id: uuidv4(),
    title: title.trim(),
    description: description?.trim() || "",
    priority: priority || "medium",   // low | medium | high
    completed: false,
    dueDate: dueDate || null,
    tags: tags || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  todos.push(newTodo);
  writeTodos(todos);
  res.status(201).json(newTodo);
});

// PUT /todos/:id  — full update
app.put("/todos/:id", (req, res) => {
  const todos = readTodos();
  const idx = todos.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Todo not found" });

  const { title, description, priority, completed, dueDate, tags } = req.body;
  if (title !== undefined && !title.trim()) {
    return res.status(400).json({ error: "Title cannot be empty" });
  }
  todos[idx] = {
    ...todos[idx],
    title: title?.trim() ?? todos[idx].title,
    description: description?.trim() ?? todos[idx].description,
    priority: priority ?? todos[idx].priority,
    completed: completed ?? todos[idx].completed,
    dueDate: dueDate ?? todos[idx].dueDate,
    tags: tags ?? todos[idx].tags,
    updatedAt: new Date().toISOString(),
  };
  writeTodos(todos);
  res.json(todos[idx]);
});

// PATCH /todos/:id/toggle  — toggle completed status
app.patch("/todos/:id/toggle", (req, res) => {
  const todos = readTodos();
  const idx = todos.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Todo not found" });
  todos[idx].completed = !todos[idx].completed;
  todos[idx].updatedAt = new Date().toISOString();
  writeTodos(todos);
  res.json(todos[idx]);
});

// DELETE /todos/:id  — delete a single todo
app.delete("/todos/:id", (req, res) => {
  const todos = readTodos();
  const idx = todos.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Todo not found" });
  const deleted = todos.splice(idx, 1)[0];
  writeTodos(todos);
  res.json({ message: "Todo deleted", todo: deleted });
});

// DELETE /todos  — delete all completed todos (bulk clear)
app.delete("/todos", (req, res) => {
  let todos = readTodos();
  const before = todos.length;
  todos = todos.filter(t => !t.completed);
  writeTodos(todos);
  res.json({ message: `Deleted ${before - todos.length} completed todos` });
});

app.listen(PORT, () => {
  console.log(`Todo API running on http://localhost:${PORT}`);
});
