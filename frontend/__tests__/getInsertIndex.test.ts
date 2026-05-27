import { describe, it, expect } from "vitest";
import { getInsertIndex } from "@/lib/getInsertIndex";
import type { Column } from "@/lib/types";

function mockEvent(
  activeId: string,
  overId: string,
  activeMidY: number,
  overMidY: number,
  overHeight = 80
) {
  return {
    active: {
      id: activeId,
      rect: {
        current: {
          translated: { top: activeMidY - 20, height: 40, left: 0, width: 100 },
        },
      },
    },
    over: {
      id: overId,
      rect: {
        top: overMidY - overHeight / 2,
        height: overHeight,
        left: 0,
        width: 100,
      },
    },
  } as Parameters<typeof getInsertIndex>[0];
}

const column: Column = {
  id: "col-1",
  title: "Test",
  cardIds: ["card-a", "card-b", "card-c"],
};

describe("getInsertIndex", () => {
  it("inserts before hovered card when pointer is above center", () => {
    const index = getInsertIndex(
      mockEvent("card-x", "card-b", 50, 100),
      column,
      "card-x"
    );
    expect(index).toBe(1);
  });

  it("inserts after hovered card when pointer is below center", () => {
    const index = getInsertIndex(
      mockEvent("card-x", "card-b", 150, 100),
      column,
      "card-x"
    );
    expect(index).toBe(2);
  });

  it("returns end of column when dropping on column container", () => {
    const index = getInsertIndex(
      mockEvent("card-x", "col-1", 200, 200),
      column,
      "card-x"
    );
    expect(index).toBe(3);
  });

  it("adjusts index when dragging within same column downward", () => {
    const index = getInsertIndex(
      mockEvent("card-a", "card-c", 250, 200),
      column,
      "card-a"
    );
    expect(index).toBe(2);
  });
});
