import { GameState } from '../types/gameState'
import { GridPosition, PixelPosition } from '../types/grid'
import { CELL_SIZE } from '../constants/gameConstants'

const CARRYING_BONE_OFFSET: PixelPosition = {
  x: CELL_SIZE * 0.18,
  y: -CELL_SIZE * 0.18,
}

export const getOwnerHeldBonePosition = (
  ownerPosition: GridPosition,
): GridPosition => ({
  x: ownerPosition.x,
  y: ownerPosition.y - 1,
})

export const getRenderedBonePosition = (
  state: GameState,
): GridPosition | null => {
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

export const getRenderedBoneOffset = (state: GameState): PixelPosition => {
  if (state.isCarryingBone) {
    return CARRYING_BONE_OFFSET
  }

  return { x: 0, y: 0 }
}
