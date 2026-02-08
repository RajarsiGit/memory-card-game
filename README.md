# 🧠 Memory Card Game

A beautiful and interactive memory card matching game built with React and Vite. Test your memory by finding matching pairs of emoji cards!

![React](https://img.shields.io/badge/React-19.2.0-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646cff?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- 🎮 **Classic Memory Game** - 16 cards with 8 matching pairs
- 🎨 **Beautiful UI** - Gradient backgrounds with glassmorphism effects
- 🔄 **Smooth Animations** - 3D card flip animations
- ⏱️ **Timer & Move Counter** - Track your performance
- 🎉 **Win Detection** - Celebration message when you complete the game
- 📱 **Mobile-First Design** - Optimized for phones with touch support and fluid layouts
- ⚡ **Fast & Lightweight** - Built with Vite for optimal performance

## 🚀 Getting Started

### Prerequisites

- Node.js (v20.19+ or v22.12+ recommended)
- npm (v8+ or later)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd memory-card-game
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## 🎮 How to Play

1. Click on any card to flip it and reveal the emoji
2. Click on a second card to find its match
3. If the cards match, they stay face-up
4. If they don't match, they flip back after 1 second
5. Continue until all pairs are matched
6. Try to complete the game in the fewest moves possible!
7. Click the "🔄 Restart" button to play again

## 🛠️ Technologies Used

- **React 19** - UI library
- **Vite 7** - Build tool and dev server
- **CSS3** - Styling with animations and gradients
- **ESLint** - Code linting

## 📁 Project Structure

```
memory-card-game/
├── src/
│   ├── components/
│   │   ├── Card.jsx          # Individual card component
│   │   ├── Card.css          # Card styling and flip animation
│   │   ├── Board.jsx         # Game board and logic
│   │   ├── Board.css         # Board grid layout
│   │   ├── GameStats.jsx     # Stats display and restart button
│   │   └── GameStats.css     # Stats styling
│   ├── App.jsx               # Main app component
│   ├── App.css               # App-level styling
│   ├── main.jsx              # App entry point
│   └── index.css             # Global styles
├── index.html                # HTML template
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
└── README.md                 # This file
```

## 🎯 Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

## 🎨 Customization

### Changing Card Values

Edit the `cardValues` array in `src/components/Board.jsx`:

```javascript
const cardValues = ['🚀', '🎮', '🎨', '🎵', '⚡', '🌟', '🔥', '💎'];
```

You can replace these emojis with any other emojis, icons, or even images.

### Adjusting Game Difficulty

- **Easy Mode (Current)**: 4x4 grid (16 cards, 8 pairs)
- **Medium Mode**: Add more emoji pairs and update the grid in `Board.css`
- **Hard Mode**: Increase the grid size to 6x6 (36 cards, 18 pairs)

### Customizing Colors

The game uses gradient color schemes. Modify the gradients in the CSS files:

- Card colors: `src/components/Card.css`
- Background: `src/index.css`
- UI elements: `src/components/GameStats.css`

## 📱 Mobile Support

The game is fully optimized for mobile devices:
- Cards scale fluidly using `aspect-ratio` and viewport units
- Layout fills the screen height using `100dvh` with `space-evenly` distribution
- Board is sized via `min(100%, calc(100dvh - 160px))` to keep cards square on tall screens
- Touch-optimized buttons and cards with `touch-action: manipulation`

## 🐛 Known Issues

- None at the moment! Report issues if you find any.

## 🔮 Future Enhancements

- [ ] Difficulty levels (Easy/Medium/Hard)
- [ ] High score tracking with localStorage
- [ ] Sound effects for card flips and matches
- [ ] Multiple themes (Dark/Light/Custom)
- [ ] Multiplayer mode
- [ ] Leaderboard
- [ ] Card back customization

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 👏 Acknowledgments

- Built with ❤️ using React and Vite
- Emoji graphics from standard Unicode emoji set

---

**Enjoy the game! 🎉**
