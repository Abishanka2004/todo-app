import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import TodoList from "./pages/TodoList";
import TodoDetail from "./pages/TodoDetail";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.navInner}>
        <Link to="/" style={styles.brand}>✅ TodoApp</Link>
        <Link to="/" style={styles.link}>All Todos</Link>
      </div>
    </nav>
  );
}

function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "4rem" }}>
      <h2 style={{ color: "#1e293b" }}>404 — Page not found</h2>
      <Link to="/" style={{ color: "#3b82f6" }}>Go back home</Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/todo" element={<TodoDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

const styles = {
  nav: { background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "0 1rem" },
  navInner: { maxWidth: 700, margin: "0 auto", height: 56, display: "flex", alignItems: "center", gap: 24 },
  brand: { fontSize: 18, fontWeight: 600, color: "#1e293b", textDecoration: "none" },
  link: { fontSize: 14, color: "#64748b", textDecoration: "none" },
};
