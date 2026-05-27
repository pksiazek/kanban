import type { BoardState } from "./types";

export function renameColumn(
  state: BoardState,
  columnId: string,
  title: string
): BoardState {
  return {
    ...state,
    columns: state.columns.map((col) =>
      col.id === columnId ? { ...col, title } : col
    ),
  };
}

export function addCard(
  state: BoardState,
  columnId: string,
  title: string,
  details: string,
  cardId: string
): BoardState {
  const card = { id: cardId, title, details };
  return {
    ...state,
    cards: { ...state.cards, [cardId]: card },
    columns: state.columns.map((col) =>
      col.id === columnId
        ? { ...col, cardIds: [...col.cardIds, cardId] }
        : col
    ),
  };
}

export function deleteCard(
  state: BoardState,
  cardId: string
): BoardState {
  const remainingCards = { ...state.cards };
  delete remainingCards[cardId];
  return {
    cards: remainingCards,
    columns: state.columns.map((col) => ({
      ...col,
      cardIds: col.cardIds.filter((id) => id !== cardId),
    })),
  };
}

export function moveCard(
  state: BoardState,
  cardId: string,
  toColumnId: string,
  toIndex: number
): BoardState {
  const fromColumn = state.columns.find((col) =>
    col.cardIds.includes(cardId)
  );
  if (!fromColumn) return state;

  const columns = state.columns.map((col) => {
    if (col.id === fromColumn.id) {
      return {
        ...col,
        cardIds: col.cardIds.filter((id) => id !== cardId),
      };
    }
    return col;
  });

  return {
    ...state,
    columns: columns.map((col) => {
      if (col.id !== toColumnId) return col;
      const newCardIds = [...col.cardIds];
      const insertIndex = Math.min(toIndex, newCardIds.length);
      newCardIds.splice(insertIndex, 0, cardId);
      return { ...col, cardIds: newCardIds };
    }),
  };
}

export function findColumnByCardId(
  state: BoardState,
  cardId: string
): string | undefined {
  return state.columns.find((col) => col.cardIds.includes(cardId))?.id;
}
