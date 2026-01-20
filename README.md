# Part 1: Frontend (React - Next.js)

## Objective

Build a simple Todo List UI using **React (Next.js)** that connects to the provided Todo API.

---

## Requirements

### 1) Display Todo List

- Fetch todos from the backend API
- Render todos in a list view
- Each todo item should display:
  - `title`
  - `status` (DONE / UNDONE)

---

### 2) Add Todo

- Provide an input field and an **Add** button
- User can create a new todo
- **Validation**
  - title must not be empty
  - show a simple error message if invalid

---

### 3) Update Todo Status

- User can toggle a todo status:
  - `UNDONE → DONE`
  - `DONE → UNDONE`
- Status should update via API and reflect immediately in UI

---

### 4) Delete Todo

- User can delete a todo item
- Confirm dialog is optional

---

### 5) Search by Text

- Provide a search input
- Filter todos by matching text in the title  
  _(client-side filtering is acceptable)_

---

## Optional (Bonus)

### A) Limit Add Todo to 10 tasks per day

- Maximum **10 todos per day**
- If user exceeds the limit, show an error message
- You may implement this rule either:
  - on frontend only, or
  - on both frontend + backend (recommended)

### B) Search by Status

- Add filter option:
  - ALL / DONE / UNDONE

---

## UX Expectations (Simple)

- Show **loading state** while fetching todos
- Show **empty state** when there are no todos
- Show **error state** if API request fails

---

## Notes

- Clean and readable code is more important than perfect UI
- If you run out of time, prioritize:
  1. List todos
  2. Add todo
  3. Toggle status
