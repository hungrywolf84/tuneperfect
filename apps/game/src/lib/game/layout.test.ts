import { describe, expect, it } from "vitest";

import { gridPosition, gridRowCount, usesGridLayout } from "./layout";

describe("usesGridLayout", () => {
  it("keeps up to four singers in full-width rows", () => {
    expect([1, 2, 3, 4].map(usesGridLayout)).toEqual([false, false, false, false]);
  });

  it("uses the grid from five singers on", () => {
    expect([5, 6].map(usesGridLayout)).toEqual([true, true]);
  });
});

describe("gridRowCount", () => {
  it.each([
    [5, 3],
    [6, 3],
  ])("%i singers need %i rows", (players, rows) => {
    expect(gridRowCount(players)).toBe(rows);
  });
});

describe("gridPosition", () => {
  it("puts three singers on each side with six", () => {
    const positions = Array.from({ length: 6 }, (_, index) => gridPosition(index, 6));
    expect(positions).toEqual([
      { column: 0, row: 0 },
      { column: 0, row: 1 },
      { column: 0, row: 2 },
      { column: 1, row: 0 },
      { column: 1, row: 1 },
      { column: 1, row: 2 },
    ]);
  });

  it("gives the left column the extra singer with five", () => {
    expect(Array.from({ length: 5 }, (_, index) => gridPosition(index, 5).column)).toEqual([0, 0, 0, 1, 1]);
  });
});
