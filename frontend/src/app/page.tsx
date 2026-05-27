import React from "react";
import { KanbanBoard } from "@/components/KanbanBoard";

export default function Home() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Kanban Board</h1>
        <div className="app-header-subtitle">Project Workspace</div>
      </header>
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <KanbanBoard />
      </main>
    </div>
  );
}
