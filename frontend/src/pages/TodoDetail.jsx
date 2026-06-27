import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { fetchTodo, updateTodo, toggleTodo, deleteTodo } from "../api/todos";

const priorityColor = { low: "#22c55e", medium: "#f59e0b", high: "#ef4444" };

export default function TodoDetail() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const navigate = useNavigate();

  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [saveError, setSaveError] = useState("");

  // Editable fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState([]);

  useEffect(() => {
    if (!id) { setError("No todo ID provided"); setLoading(false); return; }
    fetchTodo(id)
      .then(data => {
        setTodo(data);
        setTitle(data.title);
        setDescription(data.description);
        setPriority(data.priority);
        setDueDate(data.dueDate ? data.dueDate.slice(0, 10) : "");
        setTags(data.tags || []);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSave() {
    if (!title.trim()) { setSaveError("Title cannot be empty"); return; }
    try {
      const updated = await updateTodo(id, { title, description, priority, dueDate: dueDate || null, tags });
      setTodo(updated);
      setEditing(false);
      setSaveError("");
    } catch (e) {
      setSaveError(e.message);
    }
  }

  async function handleToggle() {
    const updated = await toggleTodo(id);
    setTodo(updated);
  }

  async function handleDelete() {
    if (!window.confirm("Delete this todo?")) return;
    await deleteTodo(id);
    navigate("/");
  }

  function addTag(e) {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  }

  if (loading) return <div style={styles.page}><p style={styles.muted}>Loading...</p></div>;
  if (error) return <div style={styles.page}><p style={styles.error}>{error}</p><button onClick={() => navigate("/")} style={styles.backBtn}>← Back</button></div>;
  if (!todo) return null;

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <button onClick={() => navigate("/")} style={styles.backBtn}>← Back to list</button>

        <div style={styles.card}>
          {/* Header */}
          <div style={styles.header}>
            <div style={{ flex: 1 }}>
              {editing ? (
                <input value={title} onChange={e => setTitle(e.target.value)} style={styles.titleInput} />
              ) : (
                <h1 style={{ ...styles.h1, ...(todo.completed ? styles.done : {}) }}>{todo.title}</h1>
              )}
              <div style={styles.badges}>
                <span style={{ ...styles.badge, background: todo.completed ? "#dcfce7" : "#fef9c3", color: todo.completed ? "#16a34a" : "#ca8a04" }}>
                  {todo.completed ? "Completed" : "Active"}
                </span>
                <span style={{ ...styles.badge, color: priorityColor[todo.priority] || "#64748b", background: "#f8fafc", border: "1px solid #e2e8f0" }}>
                  ● {editing
                    ? <select value={priority} onChange={e => setPriority(e.target.value)} style={{ border: "none", background: "transparent", fontSize: 13, color: priorityColor[priority] }}>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    : todo.priority} priority
                </span>
              </div>
            </div>
            <div style={styles.actions}>
              <button onClick={handleToggle} style={styles.toggleBtn}>
                {todo.completed ? "Mark active" : "Mark done"}
              </button>
              {!editing && <button onClick={() => setEditing(true)} style={styles.editBtn}>Edit</button>}
              <button onClick={handleDelete} style={styles.deleteBtn}>Delete</button>
            </div>
          </div>

          {/* Description */}
          <div style={styles.section}>
            <p style={styles.label}>Description</p>
            {editing ? (
              <textarea value={description} onChange={e => setDescription(e.target.value)} rows={4} style={styles.textarea} />
            ) : (
              <p style={styles.body}>{todo.description || <span style={styles.muted}>No description</span>}</p>
            )}
          </div>

          {/* Due date */}
          <div style={styles.section}>
            <p style={styles.label}>Due date</p>
            {editing ? (
              <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} style={styles.input} />
            ) : (
              <p style={styles.body}>{todo.dueDate ? new Date(todo.dueDate).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" }) : <span style={styles.muted}>Not set</span>}</p>
            )}
          </div>

          {/* Tags */}
          <div style={styles.section}>
            <p style={styles.label}>Tags</p>
            {editing && (
              <input
                type="text" placeholder="Add tag + Enter"
                value={tagInput} onChange={e => setTagInput(e.target.value)}
                onKeyDown={addTag} style={{ ...styles.input, marginBottom: 8 }}
              />
            )}
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {(editing ? tags : todo.tags).length === 0
                ? <span style={styles.muted}>No tags</span>
                : (editing ? tags : todo.tags).map(tag => (
                    <span key={tag} style={styles.tag}>
                      {tag}
                      {editing && <span onClick={() => setTags(tags.filter(t => t !== tag))} style={{ cursor: "pointer", marginLeft: 4 }}>×</span>}
                    </span>
                  ))
              }
            </div>
          </div>

          {/* Timestamps */}
          <div style={styles.timestamps}>
            <span>Created: {new Date(todo.createdAt).toLocaleString()}</span>
            <span>Updated: {new Date(todo.updatedAt).toLocaleString()}</span>
            <span style={styles.muted}>ID: {todo.id}</span>
          </div>

          {/* Save/Cancel when editing */}
          {editing && (
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button onClick={handleSave} style={styles.saveBtn}>Save changes</button>
              <button onClick={() => { setEditing(false); setSaveError(""); }} style={styles.cancelBtn}>Cancel</button>
              {saveError && <p style={styles.error}>{saveError}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#f8fafc", padding: "2rem 1rem" },
  container: { maxWidth: 680, margin: "0 auto" },
  backBtn: { background: "none", border: "none", color: "#3b82f6", fontSize: 14, cursor: "pointer", marginBottom: 16, padding: 0 },
  card: { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 28 },
  header: { display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" },
  h1: { fontSize: 24, fontWeight: 600, color: "#1e293b", marginBottom: 8 },
  done: { textDecoration: "line-through", color: "#94a3b8" },
  titleInput: { width: "100%", fontSize: 22, fontWeight: 600, padding: "6px 10px", border: "1px solid #e2e8f0", borderRadius: 8, marginBottom: 8 },
  badges: { display: "flex", gap: 8 },
  badge: { fontSize: 12, padding: "4px 10px", borderRadius: 12, fontWeight: 500 },
  actions: { display: "flex", gap: 8, alignItems: "flex-start", flexWrap: "wrap" },
  toggleBtn: { padding: "7px 14px", background: "#eff6ff", color: "#3b82f6", border: "1px solid #bfdbfe", borderRadius: 8, fontSize: 13, cursor: "pointer" },
  editBtn: { padding: "7px 14px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 13, cursor: "pointer", color: "#475569" },
  deleteBtn: { padding: "7px 14px", background: "#fff5f5", color: "#ef4444", border: "1px solid #fca5a5", borderRadius: 8, fontSize: 13, cursor: "pointer" },
  section: { marginBottom: 20 },
  label: { fontSize: 12, fontWeight: 500, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 },
  body: { fontSize: 15, color: "#334155", lineHeight: 1.6 },
  input: { width: "100%", padding: "9px 12px", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 14, boxSizing: "border-box" },
  textarea: { width: "100%", padding: "9px 12px", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 14, resize: "vertical", boxSizing: "border-box" },
  tag: { background: "#eff6ff", color: "#3b82f6", padding: "3px 10px", borderRadius: 12, fontSize: 12 },
  timestamps: { display: "flex", flexWrap: "wrap", gap: 16, fontSize: 12, color: "#94a3b8", borderTop: "1px solid #f1f5f9", paddingTop: 16, marginTop: 8 },
  saveBtn: { padding: "9px 18px", background: "#3b82f6", color: "#fff", border: "none", borderRadius: 8, fontSize: 14, cursor: "pointer" },
  cancelBtn: { padding: "9px 18px", background: "#f8fafc", color: "#64748b", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 14, cursor: "pointer" },
  error: { color: "#ef4444", fontSize: 13 },
  muted: { color: "#94a3b8", fontSize: 14 },
};
