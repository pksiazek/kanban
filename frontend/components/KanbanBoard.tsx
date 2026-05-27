"use client";

import { useState, useCallback } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCenter,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import type { BoardState } from "@/lib/types";
import { initialBoardState } from "@/lib/dummyData";
import {
  renameColumn,
  addCard,
  deleteCard,
  moveCard,
  findColumnByCardId,
} from "@/lib/boardActions";
import {
  getInsertIndex,
  resolveOverColumnId,
} from "@/lib/getInsertIndex";
import { Column } from "./Column";
import { CardItemOverlay } from "./CardItem";

function generateId() {
  return `card-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function applyDragMove(
  prev: BoardState,
  activeId: string,
  overColumnId: string,
  insertIndex: number
): BoardState {
  const activeColumnId = findColumnByCardId(prev, activeId);
  if (!activeColumnId) return prev;

  const targetColumn = prev.columns.find((col) => col.id === overColumnId);
  if (!targetColumn) return prev;

  const currentIndex = targetColumn.cardIds.indexOf(activeId);
  if (activeColumnId === overColumnId && currentIndex === insertIndex) {
    return prev;
  }
  if (activeColumnId === overColumnId) {
    const newCardIds = arrayMove(
      targetColumn.cardIds,
      currentIndex,
      insertIndex
    );
    return {
      ...prev,
      columns: prev.columns.map((col) =>
        col.id === overColumnId ? { ...col, cardIds: newCardIds } : col
      ),
    };
  }

  if (currentIndex === insertIndex) return prev;
  return moveCard(prev, activeId, overColumnId, insertIndex);
}

export function KanbanBoard() {
  const [board, setBoard] = useState<BoardState>(initialBoardState);
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const columnIds = board.columns.map((col) => col.id);

  const handleRename = useCallback((columnId: string, title: string) => {
    setBoard((prev) => renameColumn(prev, columnId, title));
  }, []);

  const handleAddCard = useCallback(
    (columnId: string, title: string, details: string) => {
      setBoard((prev) => addCard(prev, columnId, title, details, generateId()));
    },
    []
  );

  const handleDeleteCard = useCallback((cardId: string) => {
    setBoard((prev) => deleteCard(prev, cardId));
  }, []);

  function handleDragStart(event: DragStartEvent) {
    setActiveCardId(String(event.active.id));
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);
    if (activeId === overId) return;

    setBoard((prev) => {
      const activeColumnId = findColumnByCardId(prev, activeId);
      if (!activeColumnId) return prev;

      const overColumnId = resolveOverColumnId(overId, columnIds, (cardId) =>
        findColumnByCardId(prev, cardId)
      );
      if (!overColumnId) return prev;

      if (activeColumnId === overColumnId) return prev;

      const overColumn = prev.columns.find((col) => col.id === overColumnId);
      if (!overColumn) return prev;

      const insertIndex = getInsertIndex(event, overColumn, activeId);
      return applyDragMove(prev, activeId, overColumnId, insertIndex);
    });
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveCardId(null);

    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);
    if (activeId === overId) return;

    setBoard((prev) => {
      const activeColumnId = findColumnByCardId(prev, activeId);
      if (!activeColumnId) return prev;

      const overColumnId = resolveOverColumnId(overId, columnIds, (cardId) =>
        findColumnByCardId(prev, cardId)
      );
      if (!overColumnId) return prev;

      const overColumn = prev.columns.find((col) => col.id === overColumnId);
      if (!overColumn) return prev;

      const insertIndex = getInsertIndex(event, overColumn, activeId);
      return applyDragMove(prev, activeId, overColumnId, insertIndex);
    });
  }

  const activeCard = activeCardId ? board.cards[activeCardId] : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div
        className="flex gap-4 overflow-x-auto pb-4"
        data-testid="kanban-board"
      >
        {board.columns.map((column) => {
          const cards = column.cardIds
            .map((id) => board.cards[id])
            .filter(Boolean);
          return (
            <Column
              key={column.id}
              column={column}
              cards={cards}
              onRename={handleRename}
              onAddCard={handleAddCard}
              onDeleteCard={handleDeleteCard}
            />
          );
        })}
      </div>

      <DragOverlay>
        {activeCard ? <CardItemOverlay card={activeCard} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
