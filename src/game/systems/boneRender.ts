import { Direction } from '../types/direction'
import { GameState } from '../types/gameState'
import { GridPosition, PixelPosition } from '../types/grid'
import { CELL_SIZE } from '../constants/gameConstants'

const CARRYING_BONE_OFFSETS: Record<Direction, PixelPosition> = {
  right: { x: CELL_SIZE * 0.22, y: -CELL_SIZE * 0.08 },
  left: { x: -CELL_SIZE * 0.22, y: -CELL_SIZE * 0.08 },
  up: { x: 0, y: -CELL_SIZE * 0.22 },
  down: { x: 0, y: CELL_SIZE * 0.22 },
}

const HORIZONTAL_ROTATION = 0
const VERTICAL_ROTATION = Math.PI / 2

export interface BoneRenderTransform {
  position: GridPosition | null
  offset: PixelPosition
  rotation: number
}

export const getOwnerHeldBonePosition = (
  ownerPosition: GridPosition,
): GridPosition => ({
  x: ownerPosition.x,
  y: ownerPosition.y - 1,
})

const getRenderedBonePosition = (state: GameState): GridPosition | null => {
  switch (state.phase) {
    case 'idle':
      return getOwnerHeldBonePosition(state.ownerPosition)
    case 'bonePlaced':
      return state.bonePosition
    case 'carryingBone':
      return state.segments[0] ?? null
    case 'gameOver':
      if (state.isCarryingBone) {
        return state.segments[0] ?? null
      }

      if (state.bonePosition !== null) {
        return state.bonePosition
      }

      return getOwnerHeldBonePosition(state.ownerPosition)
  }
}

const getRenderedBoneOffset = (state: GameState): PixelPosition => {
  if (state.isCarryingBone) {
    return CARRYING_BONE_OFFSETS[state.direction]
  }

  return { x: 0, y: 0 }
}

const getRenderedBoneRotation = (state: GameState): number => {
  if (!state.isCarryingBone) {
    return HORIZONTAL_ROTATION
  }

  if (state.direction === 'left' || state.direction === 'right') {
    return VERTICAL_ROTATION
  }

  return HORIZONTAL_ROTATION
}

export const getRenderedBoneTransform = (
  state: GameState,
): BoneRenderTransform => ({
  position: getRenderedBonePosition(state),
  offset: getRenderedBoneOffset(state),
  rotation: getRenderedBoneRotation(state),
})
