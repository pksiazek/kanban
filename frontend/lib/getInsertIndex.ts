import type { DragEndEvent, DragOverEvent } from "@dnd-kit/core";
import type { Column } from "./types";

type DragEvent = DragEndEvent | DragOverEvent;

export function resolveOverColumnId(
  overId: string,
  columnIds: string[],
  cardIdToColumnId: (cardId: string) => string | undefined
): string | undefined {
  if (columnIds.includes(overId)) return overId;
  return cardIdToColumnId(overId);
}

/**
 * Index where the dragged card should be inserted in the target column,
 * based on pointer position relative to the hovered card or column.
 */
export function getInsertIndex(
  event: DragEvent,
  overColumn: Column,
  activeId: string
): number {
  const overId = String(event.over!.id);
  const cardIds = overColumn.cardIds;

  if (overId === overColumn.id) {
    return cardIds.filter((id) => id !== activeId).length;
  }

  const overCardIndex = cardIds.indexOf(overId);
  if (overCardIndex === -1) {
    return cardIds.filter((id) => id !== activeId).length;
  }

  const activeRect = event.active.rect.current.translated;
  const overRect = event.over!.rect;

  if (!activeRect) {
    return overCardIndex;
  }

  const activeMidY = activeRect.top + activeRect.height / 2;
  const overMidY = overRect.top + overRect.height / 2;
  const insertAfter = activeMidY > overMidY;

  let insertIndex = insertAfter ? overCardIndex + 1 : overCardIndex;

  const activeIndex = cardIds.indexOf(activeId);
  if (activeIndex !== -1 && activeIndex < insertIndex) {
    insertIndex -= 1;
  }

  return Math.max(0, Math.min(insertIndex, cardIds.length));
}
