/** Number of players from which the lanes are laid out as a two-column grid. */
export const GRID_MIN_PLAYERS = 5;

export const usesGridLayout = (playerCount: number) => playerCount >= GRID_MIN_PLAYERS;

/** The grid fills top to bottom, left column first, so the left column is the longer one for an odd count. */
export const gridRowCount = (playerCount: number) => Math.ceil(playerCount / 2);

export function gridPosition(index: number, playerCount: number): { column: 0 | 1; row: number } {
  const rows = gridRowCount(playerCount);
  return index < rows ? { column: 0, row: index } : { column: 1, row: index - rows };
}
