/**
 * Small creative-mode voxel grid.
 * Place / break follows the interaction in Larisa-coding/Minecraft
 * (`src/game/interaction/placement.ts`): a selected block goes into an empty
 * in-bounds cell, and only an existing block can be removed. No textures.
 */

export const PALACE_BLOCKS = ['wall', 'roof', 'door', 'window', 'tower'] as const;

export type PalaceBlock = (typeof PALACE_BLOCKS)[number];

export const GRID_X = 7;
export const GRID_Z = 5;
export const GRID_Y = 4;

export type Cursor = { x: number; y: number; z: number };

export type PalaceCheck = {
  walls: boolean;
  roof: boolean;
  door: boolean;
  window: boolean;
  tower: boolean;
};

const keyOf = (x: number, y: number, z: number) => `${x},${y},${z}`;

export const inBounds = (x: number, y: number, z: number) =>
  x >= 0 && z >= 0 && y >= 0 && x < GRID_X && z < GRID_Z && y < GRID_Y;

export class PalaceGrid {
  private readonly cells = new Map<string, PalaceBlock>();

  get(x: number, y: number, z: number): PalaceBlock | null {
    return this.cells.get(keyOf(x, y, z)) ?? null;
  }

  canPlace(x: number, y: number, z: number): boolean {
    if (!inBounds(x, y, z)) return false;
    if (this.get(x, y, z)) return false;
    if (y === 0) return true;
    return this.get(x, y - 1, z) !== null;
  }

  place(x: number, y: number, z: number, block: PalaceBlock): boolean {
    if (!this.canPlace(x, y, z)) return false;
    this.cells.set(keyOf(x, y, z), block);
    return true;
  }

  remove(x: number, y: number, z: number): boolean {
    if (!inBounds(x, y, z)) return false;
    if (!this.get(x, y, z)) return false;
    this.cells.delete(keyOf(x, y, z));
    return true;
  }

  list(block: PalaceBlock): Cursor[] {
    const found: Cursor[] = [];
    for (const [key, value] of this.cells) {
      if (value !== block) continue;
      const [x, y, z] = key.split(',').map(Number);
      if (x === undefined || y === undefined || z === undefined) continue;
      found.push({ x, y, z });
    }
    return found;
  }
}

const orthogonal = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
] as const;

const touchesWall = (grid: PalaceGrid, cells: Cursor[]) =>
  cells.some((cell) =>
    orthogonal.some(([dx, dz]) => grid.get(cell.x + dx, cell.y, cell.z + dz) === 'wall'),
  );

const wallsStand = (cells: Cursor[]) => {
  if (cells.length < 6) return false;
  const xs = cells.map((cell) => cell.x);
  const zs = cells.map((cell) => cell.z);
  const spanX = Math.max(...xs) - Math.min(...xs);
  const spanZ = Math.max(...zs) - Math.min(...zs);
  if (spanX < 2 || spanZ < 2) return false;
  const seen = new Set(cells.map((cell) => `${cell.x},${cell.y},${cell.z}`));
  const start = cells[0];
  if (!start) return false;
  const queue = [start];
  const visited = new Set<string>([`${start.x},${start.y},${start.z}`]);
  while (queue.length) {
    const current = queue.pop();
    if (!current) break;
    for (const [dx, dz] of orthogonal) {
      const next = `${current.x + dx},${current.y},${current.z + dz}`;
      if (!seen.has(next) || visited.has(next)) continue;
      visited.add(next);
      queue.push({ x: current.x + dx, y: current.y, z: current.z + dz });
    }
    const above = `${current.x},${current.y + 1},${current.z}`;
    const below = `${current.x},${current.y - 1},${current.z}`;
    for (const next of [above, below]) {
      if (!seen.has(next) || visited.has(next)) continue;
      visited.add(next);
      const [x, y, z] = next.split(',').map(Number);
      if (x === undefined || y === undefined || z === undefined) continue;
      queue.push({ x, y, z });
    }
  }
  return visited.size >= 6;
};

const roofPatch = (cells: Cursor[]) => {
  if (cells.length < 4) return false;
  const seen = new Set(cells.map((cell) => `${cell.x},${cell.y},${cell.z}`));
  return cells.some(
    (cell) =>
      seen.has(`${cell.x + 1},${cell.y},${cell.z}`) &&
      seen.has(`${cell.x},${cell.y},${cell.z + 1}`) &&
      seen.has(`${cell.x + 1},${cell.y},${cell.z + 1}`),
  );
};

const towerStands = (cells: Cursor[]) => {
  const columns = new Map<string, number[]>();
  for (const cell of cells) {
    const key = `${cell.x},${cell.z}`;
    const levels = columns.get(key) ?? [];
    levels.push(cell.y);
    columns.set(key, levels);
  }
  for (const levels of columns.values()) {
    const sorted = [...levels].sort((a, b) => a - b);
    let run = 1;
    for (let index = 1; index < sorted.length; index += 1) {
      run = sorted[index] === (sorted[index - 1] ?? 0) + 1 ? run + 1 : 1;
      if (run >= 3) return true;
    }
  }
  return false;
};

export const evaluatePalace = (grid: PalaceGrid): PalaceCheck => {
  const walls = grid.list('wall');
  const roof = grid.list('roof');
  const door = grid.list('door');
  const window = grid.list('window');
  const tower = grid.list('tower');
  return {
    walls: wallsStand(walls),
    roof: roofPatch(roof),
    door: door.length > 0 && touchesWall(grid, door),
    window: window.length > 0 && touchesWall(grid, window),
    tower: towerStands(tower),
  };
};

export const palaceReady = (check: PalaceCheck) =>
  check.walls && check.roof && check.door && check.window && check.tower;

export const clampCursor = (cursor: Cursor): Cursor => ({
  x: Math.min(GRID_X - 1, Math.max(0, cursor.x)),
  y: Math.min(GRID_Y - 1, Math.max(0, cursor.y)),
  z: Math.min(GRID_Z - 1, Math.max(0, cursor.z)),
});

export const screenStep = (turns: number, screen: 'up' | 'down' | 'left' | 'right') => {
  const base = {
    up: { dx: 0, dz: -1 },
    down: { dx: 0, dz: 1 },
    left: { dx: -1, dz: 0 },
    right: { dx: 1, dz: 0 },
  }[screen];
  let dx = base.dx;
  let dz = base.dz;
  const quarter = ((turns % 4) + 4) % 4;
  for (let index = 0; index < quarter; index += 1) {
    const nextDx = dz;
    dz = -dx;
    dx = nextDx;
  }
  return { dx, dz };
};

export const screenSize = (turns: number) => {
  const quarter = ((turns % 4) + 4) % 4;
  return quarter % 2 === 0 ? { width: GRID_X, depth: GRID_Z } : { width: GRID_Z, depth: GRID_X };
};

export const screenToWorld = (col: number, row: number, turns: number) => {
  const quarter = ((turns % 4) + 4) % 4;
  let width = quarter % 2 === 0 ? GRID_X : GRID_Z;
  let depth = quarter % 2 === 0 ? GRID_Z : GRID_X;
  let cx = col;
  let cz = row;
  for (let index = 0; index < quarter; index += 1) {
    const oldX = depth - 1 - cz;
    const oldZ = cx;
    cx = oldX;
    cz = oldZ;
    const nextWidth = depth;
    depth = width;
    width = nextWidth;
  }
  return { x: cx, z: cz };
};

export const worldToScreen = (x: number, z: number, turns: number) => {
  let cx = x;
  let cz = z;
  let width = GRID_X;
  let depth = GRID_Z;
  const quarter = ((turns % 4) + 4) % 4;
  for (let index = 0; index < quarter; index += 1) {
    const nextCx = cz;
    const nextCz = width - 1 - cx;
    cx = nextCx;
    cz = nextCz;
    const nextWidth = depth;
    depth = width;
    width = nextWidth;
  }
  return { col: cx, row: cz, width, depth };
};
