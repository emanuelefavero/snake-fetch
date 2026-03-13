import { Direction } from '../types/direction'
import { GridPosition } from '../types/grid'

export const BOARD_COLUMNS = 24
export const BOARD_ROWS = 18
export const CELL_SIZE = 32
export const BOARD_PADDING = 32
export const HUD_HEIGHT = 96

export const BOARD_WIDTH = BOARD_COLUMNS * CELL_SIZE
export const BOARD_HEIGHT = BOARD_ROWS * CELL_SIZE
export const BOARD_OFFSET_X = BOARD_PADDING
export const BOARD_OFFSET_Y = HUD_HEIGHT

export const GAME_WIDTH = BOARD_WIDTH + BOARD_PADDING * 2
export const GAME_HEIGHT = BOARD_OFFSET_Y + BOARD_HEIGHT + BOARD_PADDING

export const MOVE_INTERVAL_MS = 140
export const INITIAL_DOG_LENGTH = 3
export const INITIAL_DIRECTION: Direction = 'right'
export const INITIAL_DOG_SEGMENTS: GridPosition[] = [
  { x: 6, y: 6 },
  { x: 5, y: 6 },
  { x: 4, y: 6 },
]
export const OWNER_POSITION: GridPosition = { x: 12, y: 16 }

export const COLORS = {
  background: 0x08131f,
  panel: 0x122235,
  panelText: 0xe8f1f8,
  gridLine: 0x1c3651,
  boardBorder: 0x2f5d86,
  dogHead: 0x2f9e44,
  dogHeadCarrying: 0xf4a261,
  dogBody: 0x74c69d,
  owner: 0x3a86ff,
  bone: 0xf2e8cf,
  boneAccent: 0xd6c39f,
  gameOver: 0xff6b6b,
} as const

export const GAME_TITLE = 'Snake Fetch'
