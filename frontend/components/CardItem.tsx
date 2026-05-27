"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Card } from "@/lib/types";

type CardItemProps = {
  card: Card;
  columnId: string;
  onDelete: (cardId: string) => void;
};

export function CardItem({ card, columnId, onDelete }: CardItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    data: { type: "card", columnId },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group rounded-lg border border-gray-100 bg-white p-3 shadow-sm ${
        isDragging ? "opacity-40 shadow-md" : "hover:shadow-md"
      }`}
      data-testid={`card-${card.id}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div
          className="flex-1 cursor-grab active:cursor-grabbing"
          {...attributes}
          {...listeners}
        >
          <h3 className="text-sm font-semibold text-[var(--dark-navy)]">
            {card.title}
          </h3>
          {card.details && (
            <p className="mt-1 text-xs leading-relaxed text-[var(--gray-text)]">
              {card.details}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => onDelete(card.id)}
          className="shrink-0 rounded p-1 text-[var(--gray-text)] opacity-0 transition-opacity hover:bg-red-50 hover:text-red-600 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-red-300 group-hover:opacity-100"
          aria-label={`Delete ${card.title}`}
          data-testid={`delete-card-${card.id}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4"
            aria-hidden
          >
            <path
              fillRule="evenodd"
              d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 9.24A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-9.24.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.16.96l1.06 1.392a.75.75 0 101.2.912l1.06-1.392a.75.75 0 00-1.16-.96l-.94 1.232-.94-1.232z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

export function CardItemOverlay({ card }: { card: Card }) {
  return (
    <div
      className="rounded-lg border-2 border-[var(--accent-yellow)] bg-white p-3 shadow-lg"
      data-testid={`card-overlay-${card.id}`}
    >
      <h3 className="text-sm font-semibold text-[var(--dark-navy)]">
        {card.title}
      </h3>
      {card.details && (
        <p className="mt-1 text-xs text-[var(--gray-text)]">{card.details}</p>
      )}
    </div>
  );
}
