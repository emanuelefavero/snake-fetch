import Phaser, { Scene } from 'phaser'
import { BoneRenderer } from '../entities/Bone'
import { DogRenderer } from '../entities/Dog'
import { OwnerRenderer } from '../entities/Owner'
import {
  BOARD_COLUMNS,
  BOARD_HEIGHT,
  BOARD_OFFSET_X,
  BOARD_OFFSET_Y,
  BOARD_ROWS,
  BOARD_WIDTH,
  CELL_SIZE,
  COLORS,
  GAME_TITLE,
  MOVE_INTERVAL_MS,
} from '../constants/gameConstants'
import { getValidBonePlacement } from '../systems/bonePlacement'
import { getRenderedBoneTransform } from '../systems/boneRender'
import { queueDirection } from '../systems/input'
import { advanceRound, applyBonePlacement } from '../systems/roundState'
import { createInitialGameState, GameState } from '../types/gameState'
import { Direction } from '../types/direction'

export class Game extends Scene {
  private state: GameState = createInitialGameState()
  private dogRenderer?: DogRenderer
  private ownerRenderer?: OwnerRenderer
  private boneRenderer?: BoneRenderer
  private scoreText?: Phaser.GameObjects.Text
  private statusText?: Phaser.GameObjects.Text
  private hintText?: Phaser.GameObjects.Text
  private restartText?: Phaser.GameObjects.Text
  private boardGraphics?: Phaser.GameObjects.Graphics
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys
  private restartKey?: Phaser.Input.Keyboard.Key

  constructor() {
    super('Game')
  }

  create() {
    this.state = createInitialGameState()
    this.state.lastMoveTime = this.time.now

    this.drawBoard()
    this.createHud()
    this.setupInputs()
    this.setupRenderers()
    this.renderState()
  }

  update(time: number) {
    if (this.state.phase === 'gameOver') {
      if (Phaser.Input.Keyboard.JustDown(this.restartKey!)) {
        this.resetGame()
      }

      return
    }

    const elapsed = time - this.state.lastMoveTime

    if (elapsed < MOVE_INTERVAL_MS) {
      return
    }

    const steps = Math.floor(elapsed / MOVE_INTERVAL_MS)

    for (let step = 0; step < steps; step += 1) {
      this.state = advanceRound(this.state)
      this.state.lastMoveTime += MOVE_INTERVAL_MS

      if (this.state.phase === 'gameOver') {
        break
      }
    }

    this.renderState()
  }

  private drawBoard() {
    this.boardGraphics?.destroy()

    const graphics = this.add.graphics()
    graphics.fillStyle(COLORS.panel)
    graphics.fillRect(BOARD_OFFSET_X, BOARD_OFFSET_Y, BOARD_WIDTH, BOARD_HEIGHT)
    graphics.lineStyle(3, COLORS.boardBorder)
    graphics.strokeRect(BOARD_OFFSET_X, BOARD_OFFSET_Y, BOARD_WIDTH, BOARD_HEIGHT)
    graphics.lineStyle(1, COLORS.gridLine, 0.75)

    for (let column = 1; column < BOARD_COLUMNS; column += 1) {
      const x = BOARD_OFFSET_X + column * CELL_SIZE
      graphics.lineBetween(x, BOARD_OFFSET_Y, x, BOARD_OFFSET_Y + BOARD_HEIGHT)
    }

    for (let row = 1; row < BOARD_ROWS; row += 1) {
      const y = BOARD_OFFSET_Y + row * CELL_SIZE
      graphics.lineBetween(BOARD_OFFSET_X, y, BOARD_OFFSET_X + BOARD_WIDTH, y)
    }

    this.boardGraphics = graphics
  }

  private createHud() {
    this.scoreText = this.add.text(BOARD_OFFSET_X, 24, 'Score: 0', {
      fontFamily: 'monospace',
      fontSize: '30px',
      color: '#e8f1f8',
    })

    this.statusText = this.add.text(BOARD_OFFSET_X, 58, '', {
      fontFamily: 'monospace',
      fontSize: '18px',
      color: '#e8f1f8',
    })

    this.hintText = this.add.text(BOARD_OFFSET_X + BOARD_WIDTH, 24, '', {
      fontFamily: 'monospace',
      fontSize: '16px',
      color: '#b9c8d8',
      align: 'right',
    })
    this.hintText.setOrigin(1, 0)

    this.restartText = this.add.text(
      BOARD_OFFSET_X + BOARD_WIDTH / 2,
      BOARD_OFFSET_Y + BOARD_HEIGHT / 2,
      'Game Over\nPress Space to restart',
      {
        fontFamily: 'monospace',
        fontSize: '32px',
        color: '#ff6b6b',
        align: 'center',
        stroke: '#08131f',
        strokeThickness: 6,
      },
    )
    this.restartText.setOrigin(0.5)
    this.restartText.setVisible(false)
  }

  private setupInputs() {
    this.cursors = this.input.keyboard?.createCursorKeys()
    this.restartKey = this.input.keyboard?.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE,
    )

    if (this.cursors !== undefined) {
      this.cursors.up.on('down', () => this.handleDirectionInput('up'))
      this.cursors.down.on('down', () => this.handleDirectionInput('down'))
      this.cursors.left.on('down', () => this.handleDirectionInput('left'))
      this.cursors.right.on('down', () => this.handleDirectionInput('right'))
    }

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.state.phase === 'gameOver') {
        return
      }

      const bonePosition = getValidBonePlacement({
        pointerX: pointer.x,
        pointerY: pointer.y,
        phase: this.state.phase,
        segments: this.state.segments,
        ownerPosition: this.state.ownerPosition,
        bonePosition: this.state.bonePosition,
      })

      if (bonePosition === null) {
        return
      }

      this.state = applyBonePlacement(this.state, bonePosition)
      this.renderState()
    })
  }

  private setupRenderers() {
    this.dogRenderer?.destroy()
    this.ownerRenderer?.destroy()
    this.boneRenderer?.destroy()

    this.dogRenderer = new DogRenderer(this)
    this.ownerRenderer = new OwnerRenderer(this)
    this.boneRenderer = new BoneRenderer(this)
  }

  private handleDirectionInput(direction: Direction) {
    if (this.state.phase === 'gameOver') {
      return
    }

    this.state = {
      ...this.state,
      queuedDirection: queueDirection(
        this.state.direction,
        this.state.queuedDirection,
        direction,
      ),
    }
  }

  private renderState() {
    const boneTransform = getRenderedBoneTransform(this.state)

    this.dogRenderer?.render(this.state.segments)
    this.ownerRenderer?.render(this.state.ownerPosition)
    this.boneRenderer?.render(
      boneTransform.position,
      boneTransform.offset,
      boneTransform.rotation,
    )

    this.scoreText?.setText(`Score: ${this.state.score}`)
    this.statusText?.setText(this.getStatusText())
    this.hintText?.setText(
      [
        `${GAME_TITLE}`,
        'Player 1: Arrow keys',
        'Player 2: Click to place a bone',
      ].join('\n'),
    )
    this.restartText?.setVisible(this.state.phase === 'gameOver')
  }

  private getStatusText(): string {
    switch (this.state.phase) {
      case 'idle':
        return 'Owner: place a bone on an open tile.'
      case 'bonePlaced':
        return 'Dog: fetch the bone and bring it back.'
      case 'carryingBone':
        return 'Dog: return the bone to the owner.'
      case 'gameOver':
        return 'The dog crashed. Press Space to restart.'
    }
  }

  private resetGame() {
    this.state = createInitialGameState()
    this.state.lastMoveTime = this.time.now
    this.renderState()
  }
}
