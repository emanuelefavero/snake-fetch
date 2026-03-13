# Snake Fetch — Mini Game Spec

## 1. Concept

**Snake Fetch** is a small local multiplayer web game inspired by classic Snake.

- **Player 1** controls a dog that moves like a snake on a grid.
- **Player 2** controls the owner by placing a bone on the map.
- The dog must pick up the bone and return it to the owner.
- Each successful return increases the dog's body length by 1, just like Snake after eating food.

The goal is to preserve the feel of classic Snake while adding a second local player and a simple fetch loop.

---

## 2. Core Design Goals

- Keep the first version **minimal and playable**.
- Stay **very close to Snake** in movement, growth, and failure conditions.
- Make the second player meaningful without adding too much complexity.
- Build the codebase so that later features can be added without rewriting everything.

---

## 3. Core Gameplay Loop

1. The owner places a bone on a valid tile.
2. The dog moves toward the bone using Snake-style controls.
3. The dog touches the bone and enters a **carrying** state.
4. The dog returns to the owner.
5. When the dog reaches the owner while carrying the bone:
   - score increases by 1
   - dog length increases by 1
   - carrying state ends
   - Player 2 can place a new bone

6. Repeat until the dog crashes.

---

## 4. Player Roles

## Player 1 — Dog

Responsibilities:

- move the dog on the grid
- collect the bone
- return the bone to the owner
- avoid collisions

Controls:

- **Arrow keys**

Rules:

- cannot reverse direction instantly
- dies on wall collision
- dies on self collision
- movement happens on a fixed tick, not free movement

## Player 2 — Owner

Responsibilities:

- place the bone on the map
- influence the dog's path and risk

Controls:

- **mouse click / trackpad click** on a valid tile

Rules:

- can place a bone only when no bone is currently active
- cannot place a bone on:
  - the dog's head
  - the dog's body
  - the owner tile

- owner is fixed in place in v1

---

## 5. MVP Rules

## Board

- fixed-size rectangular grid
- suggested size: **20 x 20** or **24 x 18**
- each cell uses a fixed pixel size, for example **24px** or **32px**

## Dog

- starts with length **3**
- represented as a head plus body segments
- moves exactly one cell per update tick

## Owner

- stationary in v1
- placed on a fixed tile, ideally near the bottom center of the board

## Bone

- only one bone may exist at a time
- appears instantly on click in v1
- disappears when collected by the dog

## Growth

- dog grows **only after successfully returning the bone to the owner**
- not immediately on pickup

## Failure / Game Over

Game ends when:

- dog hits a wall
- dog hits its own body

Optional later decision:

- whether hitting the owner should also end the game

Recommendation for v1:

- **allow contact with owner only when carrying the bone**
- otherwise owner tile should be treated as blocked

---

## 6. Game State Model

The game can be expressed with a small state model.

## Round State

- `idle` → waiting for owner to place bone
- `bonePlaced` → bone exists on the map
- `carryingBone` → dog has picked up the bone and must return it
- `gameOver` → dog crashed

## Key Runtime State

- dog segments array
- current direction
- queued direction
- owner position
- bone position or `null`
- isCarryingBone
- pendingGrowth
- score
- current round state
- tick timer / move speed

---

## 7. Visual Style

Keep visuals simple at first.

## MVP Visual Approach

- flat colors
- grid background
- simple shapes or minimalist sprites
- clear separation between:
  - dog head
  - dog body
  - bone
  - owner

Suggested temporary rendering:

- dog head = darker rectangle
- dog body = lighter rectangles
- bone = small white / beige shape
- owner = blue square or circle

Later:

- replace shapes with small pixel-art sprites

---

## 8. Audio

Optional for MVP, but easy later.

Suggested sounds:

- bone placed
- bone picked up
- successful return
- game over

---

## 9. Scope Boundaries for V1

Include:

- single scene
- grid movement
- arrow-key input
- mouse bone placement
- score
- restart after game over

Exclude for now:

- bone physics
- charge throw
- bounce off walls
- moving owner
- multiplayer networking
- menus with many screens
- power-ups
- obstacles
- animation polish

---

## 10. Future Features

After MVP is working, possible additions:

### Phase 2

- increasing speed over time
- start screen
- game over screen
- sound effects
- better sprites

### Phase 3

- charged throws
- bouncing bone off walls
- different arena sizes
- obstacles
- moving owner
- versus or timed modes

### Phase 4

- touch controls
- mobile support
- local score history
- difficulty settings

---

## 11. Technical Recommendation

Use:

- **Phaser + TypeScript + Vite**
- plain CSS for page layout
- one main Phaser scene for MVP

Architecture goals:

- keep Phaser scene lean
- extract rules and helpers into separate files
- avoid putting all logic directly inside `Game.ts`

---

## 12. Recommended Architecture

The scene should coordinate the game, but core gameplay rules should be split into focused modules.

## Main Responsibilities

### `Game.ts`

Owns:

- Phaser lifecycle: `create`, `update`
- rendering orchestration
- input hookup
- high-level state transitions
- calling movement / collision / placement helpers

### Logic modules

Own:

- dog movement rules
- growth rules
- valid tile checks
- collision detection
- coordinate conversion
- constants

This keeps the scene readable and makes later refactors much easier.

---

## 13. Suggested File Structure

Starting from your template, a good target structure is:

```text
snake-fetch/
├── docs/
│   ├── game-design-spec.md
│   └── project-structure.md
├── public/
│   ├── assets/
│   │   ├── dog/
│   │   ├── owner/
│   │   ├── items/
│   │   └── audio/
│   ├── favicon.png
│   └── style.css
├── src/
│   ├── game/
│   │   ├── main.ts
│   │   ├── config.ts
│   │   ├── constants/
│   │   │   └── gameConstants.ts
│   │   ├── scenes/
│   │   │   └── Game.ts
│   │   ├── entities/
│   │   │   ├── Dog.ts
│   │   │   ├── Owner.ts
│   │   │   └── Bone.ts
│   │   ├── systems/
│   │   │   ├── input.ts
│   │   │   ├── movement.ts
│   │   │   ├── collisions.ts
│   │   │   ├── bonePlacement.ts
│   │   │   └── roundState.ts
│   │   ├── types/
│   │   │   ├── direction.ts
│   │   │   ├── grid.ts
│   │   │   └── gameState.ts
│   │   └── utils/
│   │       ├── grid.ts
│   │       └── random.ts
│   ├── main.ts
│   └── vite-env.d.ts
├── vite/
│   ├── config.dev.mjs
│   └── config.prod.mjs
├── .gitignore
├── .prettierrc
├── LICENSE
├── README.md
├── index.html
├── log.js
├── package-lock.json
├── package.json
├── screenshot.png
└── tsconfig.json
```

---

## 14. File Responsibilities

## `src/game/config.ts`

Contains Phaser configuration:

- width / height
- background color
- parent container
- scene registration
- scale mode

## `src/game/constants/gameConstants.ts`

Single source of truth for gameplay constants:

- board columns
- board rows
- cell size
- initial dog length
- move interval
- owner starting position

## `src/game/types/direction.ts`

Direction type and helpers.

Example:

- `up`
- `down`
- `left`
- `right`

## `src/game/types/grid.ts`

Types for grid positions.

Example:

- `GridPosition`
- `GridSize`

## `src/game/types/gameState.ts`

Main game state types.

Example:

- round phase
- carrying flag
- score

## `src/game/entities/Dog.ts`

Represents the dog data model.

Suggested responsibilities:

- hold segments
- store direction
- queue next direction
- apply movement
- apply growth
- expose head position

Important note:

- this can start as a plain class or even a pure data module
- it does **not** need to extend a Phaser GameObject for MVP

## `src/game/entities/Owner.ts`

Represents the fixed owner position and optional rendering metadata.

## `src/game/entities/Bone.ts`

Represents whether a bone exists and where.

## `src/game/systems/input.ts`

Maps Phaser keyboard input into game directions.

Responsibilities:

- read arrow keys
- prevent invalid reverse moves
- optionally handle restart key later

## `src/game/systems/movement.ts`

Pure movement logic.

Responsibilities:

- compute next head cell
- move segments
- handle pending growth

## `src/game/systems/collisions.ts`

Rules for collisions.

Responsibilities:

- wall collision
- self collision
- dog-to-bone collision
- dog-to-owner collision

## `src/game/systems/bonePlacement.ts`

Validates owner clicks.

Responsibilities:

- convert pointer click to grid cell
- verify tile is legal
- return valid placement or reject

## `src/game/systems/roundState.ts`

Encodes round transitions.

Responsibilities:

- idle -> bonePlaced
- bonePlaced -> carryingBone
- carryingBone -> idle
- any -> gameOver

## `src/game/utils/grid.ts`

Utility helpers.

Responsibilities:

- grid to pixel conversion
- pixel to grid conversion
- bounds checks
- equality checks for positions

---

## 15. Recommended Implementation Order

Build in this order:

1. **Board constants and grid helpers**
2. **Dog movement on a fixed tick**
3. **Direction input with no reverse turns**
4. **Wall and self collision**
5. **Render dog, owner, and board**
6. **Mouse click to place bone**
7. **Bone pickup detection**
8. **Return-to-owner detection**
9. **Growth on successful return**
10. **Score and restart flow**

This order keeps the game playable at every step.

---

## 16. Practical Notes for Phaser

Recommended approach for MVP:

- use one scene: `Game.ts`
- use Phaser for rendering and input
- keep core rules mostly framework-light where possible

Rendering can start very simply:

- draw rectangles for dog segments
- draw a circle or small shape for owner
- draw a bone placeholder shape

Once gameplay feels good, swap in sprites if needed.

---

## 17. Pseudocode Flow

```ts
create() {
  setupBoard()
  setupDog()
  setupOwner()
  setupInput()
  setupPointerHandling()
  renderInitialState()
}

update(time) {
  if (state.phase === 'gameOver') return

  if (!shouldAdvanceMovementTick(time)) return

  applyQueuedDirection()
  moveDog()

  if (hitsWall() || hitsSelf()) {
    setGameOver()
    return
  }

  if (boneExists() && dogHeadIsOnBone()) {
    setCarryingBone(true)
    clearBone()
    setPhase('carryingBone')
  }

  if (isCarryingBone() && dogHeadIsOnOwner()) {
    growDogNextMoveOrImmediately()
    incrementScore()
    setCarryingBone(false)
    setPhase('idle')
  }

  redrawScene()
}
```

---

## 18. Naming Suggestions for Code

Consistent naming will help a lot.

Suggested terms:

- `dog`
- `owner`
- `bone`
- `segments`
- `direction`
- `queuedDirection`
- `phase`
- `score`
- `pendingGrowth`

Avoid mixing names like `stick`, `apple`, and `bone` in code.
Use **bone** consistently everywhere.

---

## 19. Immediate Next Step

Create these files first:

```text
src/game/config.ts
src/game/constants/gameConstants.ts
src/game/types/direction.ts
src/game/types/grid.ts
src/game/entities/Dog.ts
src/game/systems/movement.ts
src/game/utils/grid.ts
```

Then refactor `src/game/scenes/Game.ts` so it coordinates those modules instead of containing everything inline.

---

## 20. Summary

The best MVP is:

- one Phaser scene
- grid-based board
- arrow-key dog movement
- mouse-based bone placement
- fixed owner
- growth only after successful fetch return

Focus first on the full fetch loop working correctly.
Once that loop feels fun, everything else can be layered on top.
