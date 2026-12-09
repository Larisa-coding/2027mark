import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  PalaceGrid,
  PALACE_BLOCKS,
  clampCursor,
  evaluatePalace,
  palaceReady,
  screenSize,
  screenStep,
  screenToWorld,
  type Cursor,
  type PalaceBlock,
} from '../builder/palace';
import { cls } from '../utils/cls';
import styles from './PalaceBuilder.module.css';

const LABELS: Record<PalaceBlock, string> = {
  wall: 'Стена',
  roof: 'Крыша',
  door: 'Дверь',
  window: 'Окно',
  tower: 'Башня',
};

const CHECKS = [
  ['walls', 'Стены'],
  ['roof', 'Крыша'],
  ['door', 'Дверь'],
  ['window', 'Окно'],
  ['tower', 'Башня'],
] as const;

type PalaceBuilderProps = {
  onReady: () => void;
};

export const PalaceBuilder = ({ onReady }: PalaceBuilderProps) => {
  const [grid] = useState(() => new PalaceGrid());
  const [cursor, setCursor] = useState<Cursor>({ x: 0, y: 0, z: 0 });
  const [block, setBlock] = useState<PalaceBlock>('wall');
  const [turns, setTurns] = useState(0);
  const [revision, setRevision] = useState(0);
  const [note, setNote] = useState('Курсор на клетке. Поставь стену.');
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    rootRef.current?.focus();
  }, []);

  const check = useMemo(() => evaluatePalace(grid), [grid, revision]);
  const screen = screenSize(turns);

  const bump = (next: string) => {
    setRevision((value) => value + 1);
    setNote(next);
    if (palaceReady(evaluatePalace(grid))) onReady();
  };

  const move = (screenDir: 'up' | 'down' | 'left' | 'right') => {
    const step = screenStep(turns, screenDir);
    setCursor((current) => clampCursor({ ...current, x: current.x + step.dx, z: current.z + step.dz }));
  };

  const handlePlace = () => {
    const placed = grid.place(cursor.x, cursor.y, cursor.z, block);
    bump(placed ? `${LABELS[block]} стоит.` : 'Сюда блок не встаёт: клетка занята или под ней пусто.');
  };

  const handleRemove = () => {
    const removed = grid.remove(cursor.x, cursor.y, cursor.z);
    bump(removed ? 'Блок убран.' : 'Здесь нечего убирать.');
  };

  const handleLayer = (delta: number) => {
    setCursor((current) => clampCursor({ ...current, y: current.y + delta }));
  };

  const handleRotate = () => setTurns((value) => (value + 1) % 4);

  const handleKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const keyMap: Record<string, 'up' | 'down' | 'left' | 'right'> = {
      ArrowUp: 'up',
      ArrowDown: 'down',
      ArrowLeft: 'left',
      ArrowRight: 'right',
    };
    const screenDir = keyMap[event.key];
    if (screenDir) {
      event.preventDefault();
      move(screenDir);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      handlePlace();
    }
    if (event.key === 'Backspace') {
      event.preventDefault();
      handleRemove();
    }
    if (event.key === '[') handleLayer(-1);
    if (event.key === ']') handleLayer(1);
  };

  const rows = Array.from({ length: screen.depth }, (_, row) => row);
  const cols = Array.from({ length: screen.width }, (_, col) => col);

  return (
    <div ref={rootRef} className={styles.builder} onKeyDown={handleKey} tabIndex={0} aria-label="Строительство зимнего дворца">
      <p className={styles.lead}>
        Зимний дворец: стены углом, крыша квадратом сверху, дверь и окно рядом со стеной, башня — три блока друг на друге.
      </p>
      <ul className={styles.checks}>
        {CHECKS.map(([id, label]) => (
          <li key={id} data-testid={`check-${id}`} data-done={check[id] ? 'true' : 'false'}>
            {check[id] ? '✓' : '·'} {label}
          </li>
        ))}
      </ul>
      <div className={styles.hotbar} role="radiogroup" aria-label="Тип блока">
        {PALACE_BLOCKS.map((id) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={block === id}
            className={cls(styles.swatch, styles[id], block === id && styles.picked)}
            onClick={() => setBlock(id)}
            data-testid={`block-${id}`}
          >
            {LABELS[id]}
          </button>
        ))}
      </div>
      <p className={styles.layer}>
        Этаж {cursor.y + 1} из {4}. Клетка {cursor.x + 1}:{cursor.z + 1}.
      </p>
      <div
        className={styles.grid}
        style={{ gridTemplateColumns: `repeat(${screen.width}, minmax(0, 1fr))` }}
        data-testid="palace-grid"
      >
        {rows.flatMap((row) =>
          cols.map((col) => {
            const { x: worldX, z: worldZ } = screenToWorld(col, row, turns);
            const filled = grid.get(worldX, cursor.y, worldZ);
            const selected = worldX === cursor.x && worldZ === cursor.z;
            return (
              <button
                key={`${col}-${row}`}
                type="button"
                className={cls(styles.cell, filled && styles[filled], selected && styles.selected)}
                aria-label={filled ? `${LABELS[filled]}, этаж ${cursor.y + 1}` : `Пусто, этаж ${cursor.y + 1}`}
                onClick={() => setCursor({ x: worldX, y: cursor.y, z: worldZ })}
              />
            );
          }),
        )}
      </div>
      <div className={styles.pad}>
        <button type="button" className={styles.padBtn} onClick={() => move('up')} aria-label="Курсор вверх" data-testid="cursor-up">
          ↑
        </button>
        <button type="button" className={styles.padBtn} onClick={() => move('left')} aria-label="Курсор влево" data-testid="cursor-left">
          ←
        </button>
        <button type="button" className={styles.padBtn} onClick={() => move('down')} aria-label="Курсор вниз" data-testid="cursor-down">
          ↓
        </button>
        <button type="button" className={styles.padBtn} onClick={() => move('right')} aria-label="Курсор вправо" data-testid="cursor-right">
          →
        </button>
      </div>
      <div className={styles.actions}>
        <button type="button" className="btn" onClick={handlePlace} data-testid="place-block">
          Поставить
        </button>
        <button type="button" className="btn btnSecondary" onClick={handleRemove} data-testid="remove-block">
          Убрать
        </button>
        <button type="button" className="btn btnSecondary" onClick={() => handleLayer(1)} data-testid="layer-up">
          Этаж выше
        </button>
        <button type="button" className="btn btnSecondary" onClick={() => handleLayer(-1)} data-testid="layer-down">
          Этаж ниже
        </button>
        <button type="button" className="btn btnSecondary" onClick={handleRotate} data-testid="rotate-view">
          Повернуть вид
        </button>
      </div>
      <p className={styles.note} role="status">
        {note}
      </p>
    </div>
  );
};
