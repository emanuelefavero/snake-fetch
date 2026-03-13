import { hitsBone, hitsOwner, hitsSelf, hitsWall } from './collisions'
import { resolveDirection } from './input'
import { getNextHeadPosition, moveDog } from './movement'
import { GameState, RoundState } from '../types/gameState'

const derivePhase = (
  bonePosition: GameState['bonePosition'],
  isCarryingBone: boolean,
  isGameOver: boolean,
): RoundState => {
  if (isGameOver) {
    return 'gameOver'
  }

  if (isCarryingBone) {
    return 'carryingBone'
  }

  if (bonePosition !== null) {
    return 'bonePlaced'
  }

  return 'idle'
}

export const applyBonePlacement = (
  state: GameState,
  bonePosition: GameState['bonePosition'],
): GameState => ({
  ...state,
  bonePosition,
  phase: derivePhase(bonePosition, state.isCarryingBone, false),
})

export const advanceRound = (state: GameState): GameState => {
  if (state.phase === 'gameOver') {
    return state
  }

  const direction = resolveDirection(state.direction, state.queuedDirection)
  const nextHead = getNextHeadPosition(state.segments[0], direction)

  if (
    hitsWall(nextHead) ||
    hitsSelf(nextHead, state.segments, state.pendingGrowth) ||
    (hitsOwner(nextHead, state.ownerPosition) && !state.isCarryingBone)
  ) {
    return {
      ...state,
      direction,
      queuedDirection: null,
      phase: 'gameOver',
    }
  }

  const movementResult = moveDog(state.segments, nextHead, state.pendingGrowth)

  let nextState: GameState = {
    ...state,
    direction,
    queuedDirection: null,
    segments: movementResult.segments,
    pendingGrowth: movementResult.pendingGrowth,
  }

  if (hitsBone(nextHead, state.bonePosition)) {
    nextState = {
      ...nextState,
      bonePosition: null,
      isCarryingBone: true,
    }
  }

  if (hitsOwner(nextHead, state.ownerPosition) && nextState.isCarryingBone) {
    nextState = {
      ...nextState,
      isCarryingBone: false,
      pendingGrowth: nextState.pendingGrowth + 1,
      score: nextState.score + 1,
    }
  }

  return {
    ...nextState,
    phase: derivePhase(nextState.bonePosition, nextState.isCarryingBone, false),
  }
}
