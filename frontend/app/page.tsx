import { KanbanBoard } from "@/components/KanbanBoard";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b-4 border-[var(--accent-yellow)] bg-white px-6 py-5 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--dark-navy)]">
          Project Board
        </h1>
        <p className="mt-1 text-sm text-[var(--gray-text)]">
          Drag cards between columns, rename columns, and manage your workflow.
        </p>
      </header>
      <main className="flex-1 overflow-hidden px-6 py-6">
        <KanbanBoard />
      </main>
    </div>
  );
}
