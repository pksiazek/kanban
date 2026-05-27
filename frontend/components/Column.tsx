"use client";

import { useState, useRef, useEffect } from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Column as ColumnType, Card } from "@/lib/types";
import { CardItem } from "./CardItem";
import { AddCardForm } from "./AddCardForm";

type ColumnProps = {
  column: ColumnType;
  cards: Card[];
  onRename: (columnId: string, title: string) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (cardId: string) => void;
};

export function Column({
  column,
  cards,
  onRename,
  onAddCard,
  onDeleteCard,
}: ColumnProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);
  const [showAddForm, setShowAddForm] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const { setNodeRef: setDroppableRef, isOver } = useDroppable({
    id: column.id,
  });

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  function saveTitle() {
    const trimmed = editTitle.trim();
    if (trimmed) onRename(column.id, trimmed);
    else setEditTitle(column.title);
    setIsEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") saveTitle();
    if (e.key === "Escape") {
      setEditTitle(column.title);
      setIsEditing(false);
    }
  }

  return (
    <div
      className="flex w-72 shrink-0 flex-col rounded-xl bg-gray-50/80"
      data-testid={`column-${column.id}`}
    >
      <div className="border-b-2 border-[var(--accent-yellow)] px-3 py-3">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={saveTitle}
            onKeyDown={handleKeyDown}
            className="w-full rounded border border-[var(--blue-primary)] bg-white px-2 py-1 text-sm font-semibold text-[var(--dark-navy)] focus:outline-none focus:ring-2 focus:ring-[var(--blue-primary)]"
            aria-label="Column title"
            data-testid={`column-title-input-${column.id}`}
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setEditTitle(column.title);
              setIsEditing(true);
            }}
            className="w-full text-left text-sm font-semibold text-[var(--dark-navy)] hover:text-[var(--blue-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--blue-primary)] rounded"
            data-testid={`column-title-${column.id}`}
          >
            {column.title}
            <span className="ml-2 text-xs font-normal text-[var(--gray-text)]">
              {cards.length}
            </span>
          </button>
        )}
      </div>

      <SortableContext
        items={column.cardIds}
        strategy={verticalListSortingStrategy}
      >
        <div
          ref={setDroppableRef}
          className={`flex flex-1 flex-col gap-2 overflow-y-auto p-3 min-h-[120px] ${
            isOver ? "ring-2 ring-inset ring-[var(--accent-yellow)] rounded-lg" : ""
          }`}
        >
          {cards.map((card) => (
            <CardItem
              key={card.id}
              card={card}
              columnId={column.id}
              onDelete={onDeleteCard}
            />
          ))}
        </div>
      </SortableContext>

      <div className="p-3 pt-0">
        {showAddForm ? (
          <AddCardForm
            onAdd={(title, details) => {
              onAddCard(column.id, title, details);
              setShowAddForm(false);
            }}
            onCancel={() => setShowAddForm(false)}
          />
        ) : (
          <button
            type="button"
            onClick={() => setShowAddForm(true)}
            className="w-full rounded-lg border border-dashed border-[var(--blue-primary)]/40 py-2 text-sm text-[var(--blue-primary)] hover:border-[var(--blue-primary)] hover:bg-[var(--blue-primary)]/5 focus:outline-none focus:ring-2 focus:ring-[var(--blue-primary)]"
            data-testid={`add-card-btn-${column.id}`}
          >
            + Add card
          </button>
        )}
      </div>
    </div>
  );
}
