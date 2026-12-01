# Tic Tac Toe

A simple two-player Tic Tac Toe game built with **HTML, CSS and JavaScript**.
I made this project to practice JavaScript fundamentals such as variables,
arrays, loops, functions, and DOM events.

## Live Demo

[Play the game here](https://github.com/Saroar-Alam/Tic-Tac-Toe/)

## Features

- Two players (X and O) take turns on the same device
- Detects a win in rows, columns, and diagonals
- Detects a draw when the board is full
- Highlights the winning cells
- Blocks clicks on filled cells and after the game ends
- Restart button to play again

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Page structure |
| CSS | Layout (CSS Grid and Flexbox) and styling |
| JavaScript | Game logic and DOM manipulation |

## Project Structure

```
tic-tac-toe/
├── index.html   # Page structure
├── style.css    # Styling
├── script.js    # Game logic
└── README.md    # Project description
```

## How to Run

1. Download or clone this repository:
   ```
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   ```
2. Open the project folder.
3. Double-click `index.html` to open it in your browser.

No installation is needed.

## How to Play

1. Player X starts first.
2. Click any empty cell to place your mark.
3. The first player to get 3 marks in a row, column, or diagonal wins.
4. If all 9 cells are filled and nobody wins, the game is a draw.
5. Click **Restart** to start a new game.

## How the Code Works

- The `board` array stores the state of the 9 cells.
- `winPatterns` stores all 8 winning combinations.
- `createBoard()` creates the 9 cell buttons using JavaScript.
- `handleClick()` places a mark, checks for a win or draw, and switches turns.
- `getWinLine()` checks every winning pattern against the board.
- `resetGame()` resets the game to its starting state.

## What I Learned

- Using `document.getElementById` and `createElement` to control the page
- Handling click events with `addEventListener`
- Keeping the game state in an array and showing it on the screen
- Using loops and arrays to avoid repeated code
- Building a layout with CSS Grid and Flexbox

## Future Improvements

- [ ] Score counter for X and O
- [ ] Play against the computer
- [ ] Dark mode toggle
- [ ] Sound effects and animations

## Author

**Saroar**
CSE Student, International Islamic University Chittagong (IIUC)
GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)
