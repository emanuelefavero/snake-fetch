import {
  INITIAL_DIRECTION,
  INITIAL_DOG_SEGMENTS,
  OWNER_POSITION,
} from '../constants/gameConstants'
import { Direction } from './direction'
import { GridPosition } from './grid'

export type RoundState = 'idle' | 'bonePlaced' | 'carryingBone' | 'gameOver'

export interface GameState {
  segments: GridPosition[]
  direction: Direction
  queuedDirection: Direction | null
  ownerPosition: GridPosition
  bonePosition: GridPosition | null
  isCarryingBone: boolean
  pendingGrowth: number
  score: number
  phase: RoundState
  lastMoveTime: number
}

export const createInitialGameState = (): GameState => ({
  segments: INITIAL_DOG_SEGMENTS.map((segment) => ({ ...segment })),
  direction: INITIAL_DIRECTION,
  queuedDirection: null,
  ownerPosition: { ...OWNER_POSITION },
  bonePosition: null,
  isCarryingBone: false,
  pendingGrowth: 0,
  score: 0,
  phase: 'idle',
  lastMoveTime: 0,
})
