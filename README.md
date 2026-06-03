# ❌⭕ Tic-Tac-Toe

A two-player Tic-Tac-Toe game built with vanilla HTML, CSS, and JavaScript. Players enter their names before the game starts, take turns on a 3×3 grid, and the result is displayed at the end — no frameworks, no dependencies.

---

## ✨ Features

- **Named players** — a modal dialog prompts Player 1 and Player 2 for their names before the game begins
- **Turn indicator** — displays whose turn it is at the top of the board
- **3×3 game grid** — cells rendered dynamically via JavaScript
- **Win/draw detection** — result displayed at the end of each game
- **Start & Reset buttons** — start a new game or reset mid-game at any time

---

## 🗂️ Project Structure

```
tic-tac-toe/
├── index.html    # App markup, name entry modal, game grid container
├── game.js       # Game logic, win detection, turn management, DOM rendering
└── style.css     # Board layout and styling
```

---

## 🛠️ Built With

- **HTML5** — semantic structure, native `<dialog>` element for the name entry modal
- **CSS3** — grid layout and visual styling
- **Vanilla JavaScript** — game logic, win/draw detection, dynamic DOM rendering

---

## 🚀 Getting Started

No installation needed. Just open the file in a browser:

```bash
# Clone the repository
git clone https://github.com/ehab-walid/tic-tac-toe.git
cd tic-tac-toe

# Open in your browser
open index.html
```

Or download the ZIP from GitHub and open `index.html` directly.

---

## 🎮 How to Play

1. Click **Start** — a modal will prompt both players to enter their names
2. Click **Let's go** to begin
3. Players take turns clicking cells on the 3×3 grid to place their mark
4. The game announces the winner (or a draw) when the game ends
5. Click **Reset** to start over at any time

---

## 👤 Author

**Ehab Walid** — [GitHub](https://github.com/ehab-walid)