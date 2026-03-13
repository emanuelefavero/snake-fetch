# AGENTS.md

This file provides guidance for AI coding agents working in this repository.

## Project Overview

This project implements **Snake Fetch**, a minimal browser game built with:

- Phaser.js
- TypeScript
- Vite

The game is a two-player local multiplayer variation of the classic Snake game.

Gameplay summary:

- Player 1 controls a **dog** that moves like Snake.
- Player 2 controls the **owner** who throws a **bone** onto the map.
- The dog must pick up the bone and return it to the owner.
- Each successful return increases the dog’s body length by 1.

The full design specification is located at: `docs/design.md`.

Agents must follow that specification when implementing gameplay features.

---

## Development Commands

- Install dependencies: `npm install`
- Start development server: `npm run dev`
- Build for production: `npm run build`

---

## Technology Stack

Core stack:

- **Phaser 3**
- **TypeScript**
- **Vite**

Constraints:

- Do NOT introduce additional frameworks.
- Do NOT introduce React or Next.js.
- Use plain CSS only.

---

## Architecture Principles

This project prioritizes **simplicity and readability**.

Follow these principles:

1. Prefer **small modules with single responsibility**.
2. Keep Phaser scenes **thin**.
3. Put gameplay logic in separate modules when appropriate.
4. Avoid unnecessary abstractions.
5. Avoid complex patterns unless clearly needed.

Do **not overengineer**.

If a simple function works, prefer it over classes or patterns.

---

## Project Structure

Current important directories:

- `docs/`: Design documents and specifications.
- `public/`: Static assets (images, sounds) and CSS.
- `src/game/`: Core game code (Phaser scenes, game logic).

Target structure for gameplay code:

```txt
src/game/
config.ts
constants/
scenes/
entities/
systems/
types/
utils/
```

General responsibilities:

- `scenes/`: Phaser scenes
- `entities/`: core game objects (Dog, Bone, Owner)
- `systems/`: gameplay logic (movement, collisions, input)
- `types/`: shared TypeScript types
- `utils/`: pure helper functions

Avoid putting large amounts of logic inside scenes.

---

## Coding Style

General rules:

- Use **TypeScript strictly**.
- Prefer **named exports**.
- Prefer **pure functions** where possible.
- Keep files small and focused.
- Avoid deeply nested logic.

Formatting:

- Follow the existing Prettier configuration.
- Use consistent naming.

Naming conventions:

| Concept       | Naming         |
| ------------- | -------------- |
| dog entity    | `dog`          |
| owner entity  | `owner`        |
| bone          | `bone`         |
| grid position | `GridPosition` |
| direction     | `Direction`    |

Avoid mixing terms like `apple`, `stick`, etc.

Use **bone** consistently.

---

## Gameplay Constraints

Agents must follow the design spec in: `docs/game-spec.md`.

Important rules:

- Movement must be **grid-based**.
- Dog moves **one cell per tick**.
- Only **one bone exists at a time**.
- Dog grows **after returning the bone to the owner**, not on pickup.
- Owner is **stationary in v1**.

---

## Implementation Guidelines

When implementing new features:

1. Read `docs/game-spec.md`.
2. Keep the Phaser scene focused on orchestration.
3. Place reusable logic in systems or utils.
4. Prefer incremental changes over large refactors.

Avoid adding new dependencies unless absolutely necessary.

---

## AI Agent Behavior Guidelines

Agents should:

- prefer **minimal solutions**
- avoid speculative architecture
- avoid introducing libraries
- avoid rewriting working code unnecessarily

If unsure, choose the **simplest implementation** consistent with the game spec.

---

## When Modifying Code

Agents should:

- keep commits focused
- avoid touching unrelated files
- preserve project structure
- maintain TypeScript types

If a change conflicts with the design spec, the **design spec takes precedence**.

---

## Summary

This repository is intentionally small and simple.

Focus on:

- clear gameplay logic
- minimal architecture
- readable TypeScript
- adherence to the game design spec
