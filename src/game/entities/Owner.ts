import Phaser from 'phaser'
import { CELL_SIZE, COLORS } from '../constants/gameConstants'
import { GridPosition } from '../types/grid'
import { gridToPixelCenter } from '../utils/grid'

const OWNER_SIZE = CELL_SIZE - 8

export class OwnerRenderer {
  private readonly owner: Phaser.GameObjects.Rectangle

  constructor(scene: Phaser.Scene) {
    this.owner = scene.add.rectangle(0, 0, OWNER_SIZE, OWNER_SIZE, COLORS.owner)
    this.owner.setStrokeStyle(3, 0xffffff)
  }

  render(position: GridPosition) {
    const pixelCenter = gridToPixelCenter(position)
    this.owner.setPosition(pixelCenter.x, pixelCenter.y)
  }

  destroy() {
    this.owner.destroy()
  }
}
