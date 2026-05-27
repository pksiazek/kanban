"use client";

import React, { useState, useRef, useEffect } from "react";
import { Column } from "@/types/kanban";
import { KanbanCard } from "./KanbanCard";

interface KanbanColumnProps {
  column: Column;
  draggedCardId: string | null;
  onDragStart: (e: React.DragEvent, cardId: string, columnId: string) => void;
  onDragEnd: (e: React.DragEvent) => void;
  onCardDrop: (e: React.DragEvent, targetColumnId: string) => void;
  onDeleteCard: (cardId: string) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onRenameColumn: (columnId: string, newName: string) => void;
}

export const KanbanColumn: React.FC<KanbanColumnProps> = ({
  column,
  draggedCardId,
  onDragStart,
  onDragEnd,
  onCardDrop,
  onDeleteCard,
  onAddCard,
  onRenameColumn,
}) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedTitle, setEditedTitle] = useState(column.name);
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState("");
  const [newCardDetails, setNewCardDetails] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  
  const titleInputRef = useRef<HTMLInputElement>(null);
  const dragCounter = useRef(0);

  useEffect(() => {
    if (isEditingTitle && titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, [isEditingTitle]);

  const handleSaveTitle = () => {
    const trimmed = editedTitle.trim();
    if (trimmed && trimmed !== column.name) {
      onRenameColumn(column.id, trimmed);
    } else {
      setEditedTitle(column.name);
    }
    setIsEditingTitle(false);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSaveTitle();
    } else if (e.key === "Escape") {
      setEditedTitle(column.name);
      setIsEditingTitle(false);
    }
  };

  const handleAddCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newCardTitle.trim();
    if (!title) return;

    onAddCard(column.id, title, newCardDetails.trim());
    setNewCardTitle("");
    setNewCardDetails("");
    setIsAddingCard(false);
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    dragCounter.current++;
    if (dragCounter.current === 1) {
      setIsDragOver(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    dragCounter.current--;
    if (dragCounter.current === 0) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    dragCounter.current = 0;
    setIsDragOver(false);
    onCardDrop(e, column.id);
  };

  return (
    <div
      className={`column-wrapper ${isDragOver ? "drag-over" : ""}`}
      onDragEnter={handleDragEnter}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      data-testid={`column-${column.id}`}
    >
      <div className="column-header">
        <div className="column-title-container">
          {isEditingTitle ? (
            <input
              ref={titleInputRef}
              type="text"
              className="column-title-input"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              onBlur={handleSaveTitle}
              onKeyDown={handleTitleKeyDown}
              data-testid={`column-rename-input-${column.id}`}
            />
          ) : (
            <h3
              className="column-title"
              onClick={() => setIsEditingTitle(true)}
              title="Click to rename"
              data-testid={`column-title-${column.id}`}
            >
              {column.name}
            </h3>
          )}
        </div>
        <span className="column-card-count" data-testid={`column-count-${column.id}`}>
          {column.cards.length}
        </span>
      </div>

      <div className="card-list" data-testid={`card-list-${column.id}`}>
        {column.cards.map((card) => (
          <KanbanCard
            key={card.id}
            card={card}
            columnId={column.id}
            isDragging={draggedCardId === card.id}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onDelete={onDeleteCard}
          />
        ))}
      </div>

      <div className="add-card-container">
        {isAddingCard ? (
          <form onSubmit={handleAddCardSubmit} className="add-card-form" data-testid={`add-card-form-${column.id}`}>
            <input
              type="text"
              placeholder="Card title..."
              className="add-card-input"
              value={newCardTitle}
              onChange={(e) => setNewCardTitle(e.target.value)}
              required
              data-testid={`add-card-title-input-${column.id}`}
            />
            <textarea
              placeholder="Card details..."
              className="add-card-textarea"
              value={newCardDetails}
              onChange={(e) => setNewCardDetails(e.target.value)}
              data-testid={`add-card-details-input-${column.id}`}
            />
            <div className="add-card-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setIsAddingCard(false);
                  setNewCardTitle("");
                  setNewCardDetails("");
                }}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-purple" data-testid={`add-card-submit-${column.id}`}>
                Add Card
              </button>
            </div>
          </form>
        ) : (
          <button
            className="add-card-trigger-btn"
            onClick={() => setIsAddingCard(true)}
            data-testid={`add-card-trigger-${column.id}`}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add Card
          </button>
        )}
      </div>
    </div>
  );
};
