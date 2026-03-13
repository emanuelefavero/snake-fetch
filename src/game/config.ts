import { AUTO, Scale, Types } from 'phaser'
import {
  COLORS,
  GAME_HEIGHT,
  GAME_TITLE,
  GAME_WIDTH,
} from './constants/gameConstants'
import { Game as MainGame } from './scenes/Game'

export const gameConfig: Types.Core.GameConfig = {
  type: AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  parent: 'game-container',
  backgroundColor: `#${COLORS.background.toString(16).padStart(6, '0')}`,
  scale: {
    mode: Scale.FIT,
    autoCenter: Scale.CENTER_BOTH,
    expandParent: false,
    autoRound: true,
  },
  scene: [MainGame],
  title: GAME_TITLE,
}
