import { RoundState } from '../types/gameState'
import { GridPosition } from '../types/grid'
import {
  isPositionInList,
  pointerToGridPosition,
  positionsEqual,
} from '../utils/grid'

interface BonePlacementArgs {
  pointerX: number
  pointerY: number
  phase: RoundState
  segments: GridPosition[]
  ownerPosition: GridPosition
  bonePosition: GridPosition | null
}

export const getValidBonePlacement = ({
  pointerX,
  pointerY,
  phase,
  segments,
  ownerPosition,
  bonePosition,
}: BonePlacementArgs): GridPosition | null => {
  if (phase !== 'idle' || bonePosition !== null) {
    return null
  }

  const placement = pointerToGridPosition(pointerX, pointerY)

  if (placement === null) {
    return null
  }

  if (
    positionsEqual(placement, ownerPosition) ||
    isPositionInList(placement, segments)
  ) {
    return null
  }

  return placement
}
