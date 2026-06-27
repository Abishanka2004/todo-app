import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchTodos, createTodo, toggleTodo, deleteTodo, clearCompleted } from "../api/todos";

const PRIORITIES = ["all", "low", "medium", "high"];
const FILTERS = ["all", "active", "completed"];

const priorityColor = {
  low: "#22c55e",
  medium: "#f59e0b",
  high: "#ef4444",
};

export default function TodoList() {
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // New todo form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState([]);
  const [formError, setFormError] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Filter state
  const [filter, setFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [search, setSearch] = useState("");

  async function loadTodos() {
    try {
      setLoading(true);
      const data = await fetchTodos();
      setTodos(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadTodos(); }, []);

  async function handleCreate(e) {
    e.preventDefault();
    if (!title.trim()) { setFormError("Title is required"); return; }
    try {
      await createTodo({ title, description, priority, dueDate: dueDate || null, tags });
      setTitle(""); setDescription(""); setPriority("medium");
      setDueDate(""); setTags([]); setTagInput(""); setFormError("");
      setShowForm(false);
      loadTodos();
    } catch (err) {
      setFormError(err.message);
    }
  }

  async function handleToggle(id) {
    await toggleTodo(id);
    loadTodos();
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this todo?")) return;
    await deleteTodo(id);
    loadTodos();
  }

  async function handleClearCompleted() {
    if (!window.confirm("Delete all completed todos?")) return;
    await clearCompleted();
    loadTodos();
  }

  function addTag(e) {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  }

  function removeTag(tag) { setTags(tags.filter(t => t !== tag)); }

  // Derived filtered list
  const filtered = todos.filter(todo => {
    if (filter === "active" && todo.completed) return false;
    if (filter === "completed" && !todo.completed) return false;
    if (priorityFilter !== "all" && todo.priority !== priorityFilter) return false;
    if (search && !todo.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.h1}>My Todos</h1>
        <p style={styles.subtitle}>{todos.length - completedCount} remaining · {completedCount} done</p>

        {/* Search */}
        <input
          type="text"
          placeholder="Search todos..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={styles.search}
        />

        {/* Filters row */}
        <div style={styles.filterRow}>
          <div style={styles.filterGroup}>
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)}
                style={{ ...styles.filterBtn, ...(filter === f ? styles.filterBtnActive : {}) }}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div style={styles.filterGroup}>
            {PRIORITIES.map(p => (
              <button key={p} onClick={() => setPriorityFilter(p)}
                style={{ ...styles.filterBtn, ...(priorityFilter === p ? styles.filterBtnActive : {}) }}>
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div style={styles.actionRow}>
          <button onClick={() => setShowForm(v => !v)} style={styles.addBtn}>
            {showForm ? "Cancel" : "+ Add Todo"}
          </button>
          {completedCount > 0 && (
            <button onClick={handleClearCompleted} style={styles.clearBtn}>
              Clear completed ({completedCount})
            </button>
          )}
        </div>

        {/* Add todo form */}
        {showForm && (
          <form onSubmit={handleCreate} style={styles.form}>
            <input
              type="text" placeholder="Todo title *" value={title}
              onChange={e => setTitle(e.target.value)} style={styles.input}
            />
            <textarea
              placeholder="Description (optional)" value={description}
              onChange={e => setDescription(e.target.value)} rows={2} style={styles.textarea}
            />
            <div style={styles.formRow}>
              <select value={priority} onChange={e => setPriority(e.target.value)} style={styles.select}>
                <option value="low">Low priority</option>
                <option value="medium">Medium priority</option>
                <option value="high">High priority</option>
              </select>
              <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} style={styles.input} />
            </div>
            <div>
              <input
                type="text" placeholder="Add tag and press Enter"
                value={tagInput} onChange={e => setTagInput(e.target.value)}
                onKeyDown={addTag} style={styles.input}
              />
              <div style={styles.tags}>
                {tags.map(tag => (
                  <span key={tag} style={styles.tag}>
                    {tag} <span onClick={() => removeTag(tag)} style={{ cursor: "pointer" }}>×</span>
                  </span>
                ))}
              </div>
            </div>
            {formError && <p style={styles.error}>{formError}</p>}
            <button type="submit" style={styles.submitBtn}>Create Todo</button>
          </form>
        )}

        {/* Error */}
        {error && <p style={styles.error}>{error}</p>}

        {/* Todo list */}
        {loading ? (
          <p style={styles.muted}>Loading...</p>
        ) : filtered.length === 0 ? (
          <p style={styles.muted}>No todos found.</p>
        ) : (
          <ul style={styles.list}>
            {filtered.map(todo => (
              <li key={todo.id} style={styles.item}>
                <input
                  type="checkbox" checked={todo.completed}
                  onChange={() => handleToggle(todo.id)} style={styles.checkbox}
                />
                <div style={styles.itemBody} onClick={() => navigate(`/todo?id=${todo.id}`)}>
                  <span style={{ ...styles.itemTitle, ...(todo.completed ? styles.done : {}) }}>
                    {todo.title}
                  </span>
                  <div style={styles.meta}>
                    <span style={{ ...styles.priority, color: priorityColor[todo.priority] }}>
                      ● {todo.priority}
                    </span>
                    {todo.dueDate && (
                      <span style={styles.muted}>Due: {new Date(todo.dueDate).toLocaleDateString()}</span>
                    )}
                    {todo.tags.map(tag => (
                      <span key={tag} style={styles.tag}>{tag}</span>
                    ))}
                  </div>
                </div>
                <button onClick={() => navigate(`/todo?id=${todo.id}`)} style={styles.viewBtn}>View</button>
                <button onClick={() => handleDelete(todo.id)} style={styles.deleteBtn}>✕</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#f8fafc", padding: "2rem 1rem" },
  container: { maxWidth: 700, margin: "0 auto" },
  h1: { fontSize: 28, fontWeight: 600, color: "#1e293b", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "#64748b", marginBottom: 20 },
  search: { width: "100%", padding: "10px 14px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 14, marginBottom: 12, boxSizing: "border-box" },
  filterRow: { display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" },
  filterGroup: { display: "flex", gap: 6 },
  filterBtn: { padding: "5px 12px", borderRadius: 20, border: "1px solid #e2e8f0", background: "#fff", fontSize: 13, cursor: "pointer", color: "#475569" },
  filterBtnActive: { background: "#3b82f6", color: "#fff", borderColor: "#3b82f6" },
  actionRow: { display: "flex", gap: 10, marginBottom: 16 },
  addBtn: { padding: "8px 16px", background: "#3b82f6", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, cursor: "pointer" },
  clearBtn: { padding: "8px 16px", background: "#fff", color: "#ef4444", border: "1px solid #ef4444", borderRadius: 8, fontSize: 14, cursor: "pointer" },
  form: { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 20, marginBottom: 20, display: "flex", flexDirection: "column", gap: 10 },
  formRow: { display: "flex", gap: 10 },
  input: { width: "100%", padding: "9px 12px", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 14, boxSizing: "border-box" },
  textarea: { width: "100%", padding: "9px 12px", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 14, resize: "vertical", boxSizing: "border-box" },
  select: { padding: "9px 12px", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 14, flex: 1 },
  tags: { display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 },
  tag: { background: "#eff6ff", color: "#3b82f6", padding: "2px 8px", borderRadius: 12, fontSize: 12 },
  submitBtn: { padding: "10px 20px", background: "#3b82f6", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, cursor: "pointer" },
  error: { color: "#ef4444", fontSize: 13 },
  muted: { color: "#94a3b8", fontSize: 14, textAlign: "center", padding: "24px 0" },
  list: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 },
  item: { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 },
  checkbox: { width: 18, height: 18, cursor: "pointer", accentColor: "#3b82f6", flexShrink: 0 },
  itemBody: { flex: 1, cursor: "pointer" },
  itemTitle: { fontSize: 15, color: "#1e293b", fontWeight: 500 },
  done: { textDecoration: "line-through", color: "#94a3b8" },
  meta: { display: "flex", alignItems: "center", gap: 8, marginTop: 4, flexWrap: "wrap" },
  priority: { fontSize: 12, fontWeight: 500 },
  viewBtn: { padding: "5px 10px", background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: 6, fontSize: 12, cursor: "pointer", color: "#475569" },
  deleteBtn: { padding: "5px 10px", background: "#fff", border: "1px solid #fca5a5", borderRadius: 6, fontSize: 13, cursor: "pointer", color: "#ef4444" },
};
