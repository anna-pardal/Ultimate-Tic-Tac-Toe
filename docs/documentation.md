# Documentation

## Project Structure

The structure maintains a clear separation between presentation, logic, and styling:

```
/src
├── index.js
├── Application/
│   ├── App.jsx
│   ├── Components/
│   ├── State/
│   └── CSS files
└── Style/
```

- **Components/**: contains reusable UI elements such as cells, boards, timers, and game displays.

- **State/** contains pure logic modules responsible for computing transitions and validating rules.

- **App.jsx** orchestrates screen transitions and global state.

- Styling is organized per component to maintain encapsulation.

This structure improves maintainability and scalability.

## State Management

The State management is intentionally structured to ensure predictable rendering and deterministic behavior.

* `App.jsx` functions as a state machine controlling screen transitions:

  * `NAME_ENTRY`
  * `IN_GAME`
  * `GAME_OVER`

* `Game.jsx` maintains the full game state, including board configuration, active player, timer state, and win detection triggers.

* Pure functions in `/State` handle:

  * State transitions
  * Win detection
  * Rule validation
  * Sub-board resolution logic

By isolating logic from UI components, the application becomes easier to test and reason about.

## Data Flow
The data flow follows a unidirectional React pattern:
```
APP (global state)
   ↓
GAME (gameState)
   ↓
9 SubBoards
   ↓
9 Cells each
```
Each component receives state via props and triggers updates through controlled callbacks.

### Move Lifecycle

1. Player or CPU selects a cell.
2. `Game.onClick(id)` is triggered.
3. `advanceGameState()` computes the next state.
4. `setGameState()` updates React state.
5. React re-renders affected components.
6. The UI updates to reflect new constraints, highlights, and win conditions.

This deterministic cycle ensures consistent behavior across all interactions.

## CPU Logic
The current AI implementation focuses on rule compliance and structural clarity rather than advanced strategy.
It:

  * Selects only valid moves.
  * Enforces the sub-board targeting rule.
  * Defaults to any available board when required.
  * Waits 3 seconds before executing to improve UX pacing.

This modular structure allows future integration of more advanced algorithms without refactoring the entire architecture.

## Future Improvements

Planned improvements aim to enhance both gameplay depth and technical sophistication:

  * Implementing the Minimax algorithm for stronger AI decision-making.
  * Adding move history tracking and replay functionality.
  * Developing an online multiplayer mode.
  * Supporting game persistence (save/load).
  * Introducing UI themes (dark/light mode).
  * Implementing player statistics and ranking systems.
  * Improving mobile responsiveness.
  * Adding audio effects and refined animations.

Each of these improvements can be integrated incrementally thanks to the modular design.

Return to [Project Presentation](../README.md) to check out more information. 