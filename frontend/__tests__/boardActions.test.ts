import { describe, it, expect } from "vitest";
import {
  renameColumn,
  addCard,
  deleteCard,
  moveCard,
  findColumnByCardId,
} from "@/lib/boardActions";
import { initialBoardState } from "@/lib/dummyData";

describe("renameColumn", () => {
  it("renames the target column", () => {
    const result = renameColumn(initialBoardState, "col-1", "Ideas");
    expect(result.columns.find((c) => c.id === "col-1")?.title).toBe("Ideas");
  });

  it("leaves other columns unchanged", () => {
    const result = renameColumn(initialBoardState, "col-1", "Ideas");
    expect(result.columns.find((c) => c.id === "col-2")?.title).toBe("To Do");
  });
});

describe("addCard", () => {
  it("adds a card to the specified column", () => {
    const result = addCard(
      initialBoardState,
      "col-2",
      "New task",
      "Some details",
      "card-new"
    );
    expect(result.cards["card-new"]).toEqual({
      id: "card-new",
      title: "New task",
      details: "Some details",
    });
    expect(result.columns.find((c) => c.id === "col-2")?.cardIds).toContain(
      "card-new"
    );
  });
});

describe("deleteCard", () => {
  it("removes the card from state and column", () => {
    const result = deleteCard(initialBoardState, "card-1");
    expect(result.cards["card-1"]).toBeUndefined();
    expect(
      result.columns.find((c) => c.id === "col-1")?.cardIds
    ).not.toContain("card-1");
  });

  it("handles deleting the last card in a column", () => {
    const result = deleteCard(initialBoardState, "card-7");
    expect(result.columns.find((c) => c.id === "col-4")?.cardIds).toHaveLength(
      0
    );
  });
});

describe("moveCard", () => {
  it("moves a card to another column at the end", () => {
    const result = moveCard(initialBoardState, "card-1", "col-5", 3);
    expect(
      result.columns.find((c) => c.id === "col-1")?.cardIds
    ).not.toContain("card-1");
    const doneCol = result.columns.find((c) => c.id === "col-5");
    expect(doneCol?.cardIds).toContain("card-1");
    expect(doneCol?.cardIds.indexOf("card-1")).toBe(3);
  });

  it("reorders within the same column", () => {
    const result = moveCard(initialBoardState, "card-1", "col-1", 1);
    const col = result.columns.find((c) => c.id === "col-1");
    expect(col?.cardIds).toEqual(["card-2", "card-1"]);
  });

  it("moves to an empty column", () => {
    const emptyState = deleteCard(initialBoardState, "card-7");
    const result = moveCard(emptyState, "card-1", "col-4", 0);
    expect(result.columns.find((c) => c.id === "col-4")?.cardIds).toEqual([
      "card-1",
    ]);
  });
});

describe("findColumnByCardId", () => {
  it("returns the column containing the card", () => {
    expect(findColumnByCardId(initialBoardState, "card-5")).toBe("col-3");
  });

  it("returns undefined for unknown card", () => {
    expect(findColumnByCardId(initialBoardState, "card-999")).toBeUndefined();
  });
});
