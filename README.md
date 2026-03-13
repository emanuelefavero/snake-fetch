# Snake Fetch

Snake Fetch is a small local multiplayer browser game built with Phaser 3, TypeScript, and Vite.

It reworks classic Snake into a two-player fetch loop:

- Player 1 controls a dog that moves on a grid like Snake.
- Player 2 controls the owner by placing a bone on a valid tile.
- The dog must collect the bone and return it to the owner.
- Each successful return increases the dog's length by 1.

The project is currently in early development and is being built as a minimal, readable codebase with simple Phaser scenes and gameplay logic extracted into focused modules.

## Stack

- Phaser 3
- TypeScript
- Vite

## Gameplay Direction

The current design target for v1 is:

- fixed-size grid-based movement
- one dog, one stationary owner, one active bone at a time
- dog growth only after returning the bone to the owner
- local multiplayer with keyboard + mouse input
- game over on wall collision or self collision

See [docs/game-spec.md](/Users/emanuelefavero/Projects/snake-fetch/docs/game-spec.md) for the gameplay spec.

## Development

Requirements:

- Node.js
- npm

Commands:

| Command         | Description                             |
| --------------- | --------------------------------------- |
| `npm install`   | Install dependencies                    |
| `npm run dev`   | Start the local Vite development server |
| `npm run build` | Create a production build in `dist/`    |

## Project Structure

| Path        | Purpose                            |
| ----------- | ---------------------------------- |
| `docs/`     | Design and gameplay specifications |
| `public/`   | Static assets and global CSS       |
| `src/`      | Application source                 |
| `src/game/` | Core Phaser game code              |

## Notes

- Phaser handles the game runtime and rendering.
- Vite provides the local development server and production build pipeline.
- Static assets can be served from `public/` or imported from source files when needed.
