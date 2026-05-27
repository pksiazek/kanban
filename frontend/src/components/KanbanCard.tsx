"use client";

import React from "react";
import { Card } from "@/types/kanban";

interface KanbanCardProps {
  card: Card;
  columnId: string;
  isDragging: boolean;
  onDragStart: (e: React.DragEvent, cardId: string, columnId: string) => void;
  onDragEnd: (e: React.DragEvent) => void;
  onDelete: (cardId: string) => void;
}

export const KanbanCard: React.FC<KanbanCardProps> = ({
  card,
  columnId,
  isDragging,
  onDragStart,
  onDragEnd,
  onDelete,
}) => {
  return (
    <div
      className={`card-wrapper ${isDragging ? "dragging" : ""}`}
      draggable
      onDragStart={(e) => onDragStart(e, card.id, columnId)}
      onDragEnd={onDragEnd}
      data-testid={`card-${card.id}`}
    >
      <div className="card-header">
        <h4 className="card-title">{card.title}</h4>
        <button
          className="card-delete-btn"
          onClick={() => onDelete(card.id)}
          title="Delete task"
          aria-label="Delete task"
          data-testid={`delete-card-${card.id}`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18" />
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
          </svg>
        </button>
      </div>
      {card.details && <p className="card-details">{card.details}</p>}
    </div>
  );
};
