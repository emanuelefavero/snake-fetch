import { DIRECTION_VECTORS, Direction } from '../types/direction'
import { GridPosition } from '../types/grid'
import { clonePosition } from '../utils/grid'

export interface MovementResult {
  segments: GridPosition[]
  pendingGrowth: number
}

export const getNextHeadPosition = (
  head: GridPosition,
  direction: Direction,
): GridPosition => {
  const vector = DIRECTION_VECTORS[direction]

  return {
    x: head.x + vector.x,
    y: head.y + vector.y,
  }
}

export const moveDog = (
  segments: GridPosition[],
  nextHead: GridPosition,
  pendingGrowth: number,
): MovementResult => {
  const movedSegments = [clonePosition(nextHead), ...segments.map(clonePosition)]

  if (pendingGrowth > 0) {
    return {
      segments: movedSegments,
      pendingGrowth: pendingGrowth - 1,
    }
  }

  movedSegments.pop()

  return {
    segments: movedSegments,
    pendingGrowth,
  }
}
