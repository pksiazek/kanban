"use client";

import React, { useState } from "react";
import { INITIAL_COLUMNS } from "@/utils/dummyData";
import { Column, Card } from "@/types/kanban";
import { KanbanColumn } from "./KanbanColumn";

export const KanbanBoard: React.FC = () => {
  const [columns, setColumns] = useState<Column[]>(INITIAL_COLUMNS);
  const [draggedCardId, setDraggedCardId] = useState<string | null>(null);
  const [draggedSourceColumnId, setDraggedSourceColumnId] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, cardId: string, columnId: string) => {
    setDraggedCardId(cardId);
    setDraggedSourceColumnId(columnId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", JSON.stringify({ cardId, sourceColumnId: columnId }));
  };

  const handleDragEnd = () => {
    setDraggedCardId(null);
    setDraggedSourceColumnId(null);
  };

  const handleCardDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();
    
    let cardId = draggedCardId;
    let sourceColumnId = draggedSourceColumnId;

    // Fallback in case state was lost or for extra robustness
    if (!cardId || !sourceColumnId) {
      try {
        const dataStr = e.dataTransfer.getData("text/plain");
        if (dataStr) {
          const data = JSON.parse(dataStr);
          cardId = data.cardId;
          sourceColumnId = data.sourceColumnId;
        }
      } catch (err) {
        console.error("Failed to parse drop data", err);
      }
    }

    if (!cardId || !sourceColumnId || sourceColumnId === targetColumnId) {
      handleDragEnd();
      return;
    }

    setColumns((prevColumns) => {
      const sourceCol = prevColumns.find((col) => col.id === sourceColumnId);
      const targetCol = prevColumns.find((col) => col.id === targetColumnId);

      if (!sourceCol || !targetCol) return prevColumns;

      const movingCard = sourceCol.cards.find((card) => card.id === cardId);
      if (!movingCard) return prevColumns;

      return prevColumns.map((col) => {
        if (col.id === sourceColumnId) {
          return {
            ...col,
            cards: col.cards.filter((card) => card.id !== cardId),
          };
        }
        if (col.id === targetColumnId) {
          return {
            ...col,
            cards: [...col.cards, movingCard],
          };
        }
        return col;
      });
    });

    handleDragEnd();
  };

  const handleAddCard = (columnId: string, title: string, details: string) => {
    const newCard: Card = {
      id: `card-${Date.now()}`,
      title,
      details,
    };

    setColumns((prevColumns) =>
      prevColumns.map((col) => {
        if (col.id === columnId) {
          return {
            ...col,
            cards: [...col.cards, newCard],
          };
        }
        return col;
      })
    );
  };

  const handleDeleteCard = (cardId: string) => {
    setColumns((prevColumns) =>
      prevColumns.map((col) => ({
        ...col,
        cards: col.cards.filter((card) => card.id !== cardId),
      }))
    );
  };

  const handleRenameColumn = (columnId: string, newName: string) => {
    setColumns((prevColumns) =>
      prevColumns.map((col) => {
        if (col.id === columnId) {
          return {
            ...col,
            name: newName,
          };
        }
        return col;
      })
    );
  };

  return (
    <div className="board-container">
      <div className="board-columns" data-testid="kanban-board">
        {columns.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            draggedCardId={draggedCardId}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onCardDrop={handleCardDrop}
            onDeleteCard={handleDeleteCard}
            onAddCard={handleAddCard}
            onRenameColumn={handleRenameColumn}
          />
        ))}
      </div>
    </div>
  );
};
