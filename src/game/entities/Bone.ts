import Phaser from 'phaser'
import { CELL_SIZE, COLORS } from '../constants/gameConstants'
import { GridPosition, PixelPosition } from '../types/grid'
import { gridToPixelCenter } from '../utils/grid'

export class BoneRenderer {
  private readonly bone: Phaser.GameObjects.Container

  constructor(scene: Phaser.Scene) {
    const leftJoint = scene.add.circle(-8, 0, 7, COLORS.bone)
    const rightJoint = scene.add.circle(8, 0, 7, COLORS.bone)
    const center = scene.add.rectangle(0, 0, CELL_SIZE - 12, 10, COLORS.boneAccent)

    this.bone = scene.add.container(0, 0, [center, leftJoint, rightJoint])
    this.bone.setDepth(20)
    this.bone.setVisible(false)
  }

  render(position: GridPosition | null, offset?: PixelPosition, rotation = 0) {
    if (position === null) {
      this.bone.setVisible(false)
      return
    }

    const pixelCenter = gridToPixelCenter(position)
    this.bone.setPosition(
      pixelCenter.x + (offset?.x ?? 0),
      pixelCenter.y + (offset?.y ?? 0),
    )
    this.bone.setRotation(rotation)
    this.bone.setVisible(true)
  }

  destroy() {
    this.bone.destroy(true)
  }
}
