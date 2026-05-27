"use client";

import { useState } from "react";

type AddCardFormProps = {
  onAdd: (title: string, details: string) => void;
  onCancel: () => void;
};

export function AddCardForm({ onAdd, onCancel }: AddCardFormProps) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed, details.trim());
    setTitle("");
    setDetails("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-2 space-y-2 rounded-lg border border-[var(--blue-primary)]/20 bg-white p-3"
      data-testid="add-card-form"
    >
      <input
        type="text"
        placeholder="Card title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded border border-gray-200 px-2 py-1.5 text-sm text-[var(--dark-navy)] placeholder:text-[var(--gray-text)] focus:border-[var(--blue-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--blue-primary)]"
        aria-label="Card title"
        autoFocus
      />
      <textarea
        placeholder="Details (optional)"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        rows={2}
        className="w-full resize-none rounded border border-gray-200 px-2 py-1.5 text-sm text-[var(--dark-navy)] placeholder:text-[var(--gray-text)] focus:border-[var(--blue-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--blue-primary)]"
        aria-label="Card details"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          data-testid="submit-add-card"
          className="rounded bg-[var(--purple-secondary)] px-3 py-1.5 text-sm font-medium text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[var(--purple-secondary)] focus:ring-offset-1"
        >
          Add card
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded px-3 py-1.5 text-sm text-[var(--gray-text)] hover:text-[var(--dark-navy)] focus:outline-none focus:ring-2 focus:ring-[var(--blue-primary)]"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
