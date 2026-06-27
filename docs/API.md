# API Reference

Base URL: `http://localhost:4000`

All request and response bodies use JSON.

---

## Endpoints

### List todos

```
GET /todos
```

**Query parameters**

| Param | Type | Description |
|-------|------|-------------|
| `completed` | `true` / `false` | Filter by completion status |
| `priority` | `low` / `medium` / `high` | Filter by priority |

**Response** — `200 OK` — array of todo objects.

---

### Get a single todo

```
GET /todos/:id
```

**Response** — `200 OK` — single todo object.  
**Error** — `404` if not found.

---

### Create a todo

```
POST /todos
```

**Request body**

| Field | Type | Required | Default |
|-------|------|----------|---------|
| `title` | string | ✅ | — |
| `description` | string | ❌ | `""` |
| `priority` | `low` / `medium` / `high` | ❌ | `"medium"` |
| `dueDate` | ISO date string | ❌ | `null` |
| `tags` | string[] | ❌ | `[]` |

**Response** — `201 Created` — the created todo object.  
**Error** — `400` if title is missing.

---

### Update a todo

```
PUT /todos/:id
```

**Request body** — any subset of the fields accepted by `POST /todos`, plus `completed` (boolean).

**Response** — `200 OK` — the updated todo object.  
**Error** — `404` if not found, `400` if title is empty string.

---

### Toggle completed status

```
PATCH /todos/:id/toggle
```

Flips `completed` between `true` and `false`.

**Response** — `200 OK` — the updated todo object.

---

### Delete a todo

```
DELETE /todos/:id
```

**Response** — `200 OK`

```json
{ "message": "Todo deleted", "todo": { ... } }
```

---

### Clear all completed todos

```
DELETE /todos
```

Removes every todo where `completed` is `true`.

**Response** — `200 OK`

```json
{ "message": "Deleted 3 completed todos" }
```

---

## Todo object shape

```json
{
  "id": "b3f1a2d0-...",
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "priority": "medium",
  "completed": false,
  "dueDate": "2026-07-01",
  "tags": ["errands", "personal"],
  "createdAt": "2026-06-27T10:00:00.000Z",
  "updatedAt": "2026-06-27T10:00:00.000Z"
}
```
