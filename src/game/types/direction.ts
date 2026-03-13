import { GridPosition } from './grid'

export type Direction = 'up' | 'down' | 'left' | 'right'

export const DIRECTION_VECTORS: Record<Direction, GridPosition> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
}
