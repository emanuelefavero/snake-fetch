import {
  BOARD_COLUMNS,
  BOARD_OFFSET_X,
  BOARD_OFFSET_Y,
  BOARD_ROWS,
  CELL_SIZE,
} from '../constants/gameConstants'
import { Direction } from '../types/direction'
import { GridPosition, PixelPosition } from '../types/grid'

export const positionsEqual = (
  first: GridPosition | null,
  second: GridPosition | null,
): boolean => {
  if (first === null || second === null) {
    return false
  }

  return first.x === second.x && first.y === second.y
}

export const clonePosition = (position: GridPosition): GridPosition => ({
  x: position.x,
  y: position.y,
})

export const isWithinGrid = (position: GridPosition): boolean =>
  position.x >= 0 &&
  position.x < BOARD_COLUMNS &&
  position.y >= 0 &&
  position.y < BOARD_ROWS

export const isPositionInList = (
  position: GridPosition,
  positions: GridPosition[],
): boolean => positions.some((entry) => positionsEqual(position, entry))

export const isReverseDirection = (
  direction: Direction,
  currentDirection: Direction,
): boolean =>
  (direction === 'up' && currentDirection === 'down') ||
  (direction === 'down' && currentDirection === 'up') ||
  (direction === 'left' && currentDirection === 'right') ||
  (direction === 'right' && currentDirection === 'left')

export const gridToPixelCenter = (position: GridPosition): PixelPosition => ({
  x: BOARD_OFFSET_X + position.x * CELL_SIZE + CELL_SIZE / 2,
  y: BOARD_OFFSET_Y + position.y * CELL_SIZE + CELL_SIZE / 2,
})

export const pointerToGridPosition = (
  pointerX: number,
  pointerY: number,
): GridPosition | null => {
  const x = Math.floor((pointerX - BOARD_OFFSET_X) / CELL_SIZE)
  const y = Math.floor((pointerY - BOARD_OFFSET_Y) / CELL_SIZE)
  const gridPosition = { x, y }

  return isWithinGrid(gridPosition) ? gridPosition : null
}
