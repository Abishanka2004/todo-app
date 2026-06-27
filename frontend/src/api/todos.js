const BASE_URL = "http://localhost:4000";

export async function fetchTodos(filters = {}) {
  const params = new URLSearchParams();
  if (filters.completed !== undefined) params.set("completed", filters.completed);
  if (filters.priority) params.set("priority", filters.priority);
  const res = await fetch(`${BASE_URL}/todos?${params}`);
  if (!res.ok) throw new Error("Failed to fetch todos");
  return res.json();
}

export async function fetchTodo(id) {
  const res = await fetch(`${BASE_URL}/todos/${id}`);
  if (!res.ok) throw new Error("Todo not found");
  return res.json();
}

export async function createTodo(data) {
  const res = await fetch(`${BASE_URL}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to create todo");
  }
  return res.json();
}

export async function updateTodo(id, data) {
  const res = await fetch(`${BASE_URL}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to update todo");
  }
  return res.json();
}

export async function toggleTodo(id) {
  const res = await fetch(`${BASE_URL}/todos/${id}/toggle`, { method: "PATCH" });
  if (!res.ok) throw new Error("Failed to toggle todo");
  return res.json();
}

export async function deleteTodo(id) {
  const res = await fetch(`${BASE_URL}/todos/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete todo");
  return res.json();
}

export async function clearCompleted() {
  const res = await fetch(`${BASE_URL}/todos`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to clear completed todos");
  return res.json();
}
