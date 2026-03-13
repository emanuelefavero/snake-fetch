import { Direction } from '../types/direction'
import { isReverseDirection } from '../utils/grid'

export const queueDirection = (
  currentDirection: Direction,
  queuedDirection: Direction | null,
  requestedDirection: Direction,
): Direction | null => {
  if (queuedDirection !== null) {
    return queuedDirection
  }

  if (
    requestedDirection === currentDirection ||
    isReverseDirection(requestedDirection, currentDirection)
  ) {
    return queuedDirection
  }

  return requestedDirection
}

export const resolveDirection = (
  currentDirection: Direction,
  queuedDirection: Direction | null,
): Direction => queuedDirection ?? currentDirection
