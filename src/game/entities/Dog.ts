import Phaser from 'phaser'
import { CELL_SIZE, COLORS } from '../constants/gameConstants'
import { GridPosition } from '../types/grid'
import { gridToPixelCenter } from '../utils/grid'

const DOG_SEGMENT_SIZE = CELL_SIZE - 8

export class DogRenderer {
  private readonly scene: Phaser.Scene
  private readonly segments: Phaser.GameObjects.Rectangle[] = []

  constructor(scene: Phaser.Scene) {
    this.scene = scene
  }

  render(positions: GridPosition[], isCarryingBone: boolean) {
    while (this.segments.length < positions.length) {
      const segment = this.scene.add.rectangle(
        0,
        0,
        DOG_SEGMENT_SIZE,
        DOG_SEGMENT_SIZE,
        COLORS.dogBody,
      )

      segment.setStrokeStyle(2, COLORS.background)
      this.segments.push(segment)
    }

    while (this.segments.length > positions.length) {
      const segment = this.segments.pop()
      segment?.destroy()
    }

    positions.forEach((position, index) => {
      const segment = this.segments[index]
      const pixelCenter = gridToPixelCenter(position)
      const fillColor =
        index === 0
          ? isCarryingBone
            ? COLORS.dogHeadCarrying
            : COLORS.dogHead
          : COLORS.dogBody

      segment.setPosition(pixelCenter.x, pixelCenter.y)
      segment.setFillStyle(fillColor)
    })
  }

  destroy() {
    this.segments.forEach((segment) => segment.destroy())
    this.segments.length = 0
  }
}
