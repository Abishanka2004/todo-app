# Features & Functionalities

All features are documented here. Undocumented features are not considered per assignment rules.

---

## Todo list page (`/`)

### Viewing todos
- Displays all todos sorted by creation date (newest first from backend).
- Shows each todo's title, priority indicator (colour-coded), due date, and tags inline.
- Shows a summary count: "X remaining · Y done" at the top.

### Creating a todo
- Click **+ Add Todo** to expand the creation form.
- Required field: **Title**.
- Optional fields: **Description**, **Priority** (low / medium / high, default medium), **Due date**, **Tags**.
- Tags are added by typing in the tag field and pressing **Enter**. Multiple tags are supported. Each tag can be removed before saving by clicking ×.
- Clicking **Cancel** collapses the form without saving.

### Filtering todos
- **Status filter** (All / Active / Completed) — filters by whether the todo is done.
- **Priority filter** (All / Low / Medium / High) — filters by priority level.
- **Search box** — live text search across todo titles (case-insensitive).
- Filters compose: e.g. "Active + High" shows only incomplete high-priority todos.

### Completing a todo
- Check the checkbox on any todo row to toggle its `completed` status immediately.

### Deleting a todo
- Click **✕** on any row to delete it. A confirmation prompt is shown.

### Clearing completed todos
- When at least one todo is completed, a **Clear completed (N)** button appears.
- Clicking it deletes all completed todos after a confirmation prompt.

### Navigating to a todo
- Click **View** or the todo title area to navigate to the detail page at `/todo?id=<uuid>`.

---

## Todo detail page (`/todo?id=<uuid>`)

### Viewing
- Displays full todo details: title, status badge, priority badge, description, due date (human-readable), tags, and timestamps (created at / updated at).
- The todo ID is shown for reference.

### Editing
- Click **Edit** to enter edit mode. All fields become editable inline:
  - Title (text input)
  - Description (textarea)
  - Priority (dropdown)
  - Due date (date picker)
  - Tags (add with Enter, remove with ×)
- Click **Save changes** to persist. If the title is empty, an error is shown.
- Click **Cancel** to discard changes.

### Toggling completion
- **Mark done** / **Mark active** button toggles the `completed` status and updates the badge immediately.

### Deleting
- **Delete** button removes the todo and navigates back to the list page.

### Navigation
- **← Back to list** navigates to the list page.

---

## Data persistence

- Todos are stored in `backend/data/todos.json`.
- The file is created automatically on first use.
- Each todo has a `createdAt` and `updatedAt` timestamp (ISO 8601).

---

## Priority system

| Level | Colour | Meaning |
|-------|--------|---------|
| Low | Green | Nice to do, not urgent |
| Medium | Amber | Default — should be done |
| High | Red | Urgent or important |

---

## Tags

- Free-form labels attached to a todo.
- Multiple tags per todo.
- Displayed as pills on both the list and detail views.
- Filterable via the search box (searches title only — tag search is a potential future enhancement).

---

## What is not included (future scope)

- User authentication / multiple users.
- Sorting (beyond creation order).
- Due date reminders / notifications.
- Subtasks / checklists within a todo.
- Drag-and-drop reordering.
- Database backend (currently file-based JSON).
