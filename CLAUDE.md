# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Memory Card Game built with React 19 and Vite 7. A single-player card-matching game with 16 cards (8 pairs) featuring emoji values, flip animations, move counter, and timer.

## Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (default: http://localhost:5173)
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## Architecture

### Component Hierarchy

- **App.jsx** - Root component managing game state (moves, timer, win condition, reset)
- **Board.jsx** - Game logic container (card shuffling, match detection, win condition)
  - **Card.jsx** - Individual card with flip animation
- **GameStats.jsx** - Stats display (moves, timer) and restart button

### State Management Pattern

Game state flows top-down from App → Board:
- App owns: `moves`, `gameWon`, `gameStarted`, `resetTrigger`
- Board owns: `cards` array, `flippedCards`, `disabled` flag
- Board communicates back via callbacks: `onMove()`, `onWin()`

### Card State Model

Each card object in the `cards` array:
```javascript
{
  id: number,           // Unique identifier
  value: string,        // Emoji displayed (from cardValues array)
  isFlipped: boolean,   // Currently face-up
  isMatched: boolean    // Permanently matched
}
```

### Game Logic Flow

1. **Initialization**: `createDeck()` duplicates 8 emoji values and shuffles using Fisher-Yates
2. **Card Click**: Updates `isFlipped` state and adds to `flippedCards` array (max 2)
3. **Match Check**: When 2 cards flipped:
   - Match: Set `isMatched: true`, keep face-up
   - No match: After 1s delay, set `isFlipped: false`
4. **Win Detection**: Checks if all cards have `isMatched: true`
5. **Reset**: Increment `resetTrigger` to recreate deck via useEffect

### Styling Approach

- CSS Modules pattern (component-specific .css files)
- 3D flip animations using `transform: rotateY(180deg)` and `backface-visibility`
- Gradient backgrounds with glassmorphism effects (`backdrop-filter: blur()`)
- Responsive 4x4 grid layout using CSS Grid

## Key Implementation Details

- **Card flip timing**: 1 second delay for non-matches (`Board.jsx:60`)
- **Win detection delay**: 500ms after final match for animation (`Board.jsx:55`)
- **Card values**: Hardcoded emoji array at top of `Board.jsx:5`
- **Timer**: Auto-starts on first move, stops on win (`GameStats.jsx`)
- **Disabled state**: Prevents clicks during match check to avoid race conditions
