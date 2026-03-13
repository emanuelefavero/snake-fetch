import { GridPosition } from '../types/grid'
import {
  isPositionInList,
  isWithinGrid,
  positionsEqual,
} from '../utils/grid'

export const hitsWall = (position: GridPosition): boolean =>
  !isWithinGrid(position)

export const hitsSelf = (
  nextHead: GridPosition,
  segments: GridPosition[],
  pendingGrowth: number,
): boolean => {
  const collisionSegments =
    pendingGrowth > 0 ? segments : segments.slice(0, Math.max(segments.length - 1, 0))

  return isPositionInList(nextHead, collisionSegments)
}

export const hitsBone = (
  position: GridPosition,
  bonePosition: GridPosition | null,
): boolean => positionsEqual(position, bonePosition)

export const hitsOwner = (
  position: GridPosition,
  ownerPosition: GridPosition,
): boolean => positionsEqual(position, ownerPosition)
