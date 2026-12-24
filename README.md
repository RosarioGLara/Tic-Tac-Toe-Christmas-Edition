# 🎄 Christmas Tic-Tac-Toe

A Christmas-themed Tic-Tac-Toe game featuring a Python-powered AI opponent using the **Minimax algorithm**.

Choose your Christmas character, challenge the computer, and see if you can beat its strategy!

## ✨ Features

- **Christmas-themed interface:** Play using a Candy Cane (X) or Christmas Wreath (O).
- **AI opponent:** The computer uses the Minimax algorithm to evaluate possible moves and choose an optimal strategy.
- **Interactive game board:** A dynamic interface that updates after every move.
- **Game status detection:** Automatically identifies wins, losses, and draws.
- **Restart functionality:** Start a new game without reopening the application.
- **Desktop application:** Runs as a desktop app using Electron.

## 🛠️ Technologies

| Technology | Purpose |
|---|---|
| Python | Game logic and AI implementation |
| Flask | Backend API |
| JavaScript | Frontend interactions and API communication |
| HTML5 | Application structure |
| CSS3 | Styling and visual design |
| Electron | Desktop application environment |

## 🧠 How the AI Works

The computer opponent uses the **Minimax algorithm**, a recursive decision-making algorithm commonly used in two-player games.

The algorithm:

1. Evaluates the current board state.
2. Explores all possible available moves.
3. Simulates alternating moves between the human and computer.
4. Assigns scores to terminal states:
   - `+10` for a computer win.
   - `-10` for a human win.
   - `0` for a draw.
5. Selects the move with the highest possible score.

This allows the computer to play optimally.

## 📁 Project Structure

```text
TicTacToe-Christmas/
│
├── backend/
│   ├── app.py
│   ├── game.py
│   ├── main.py
│   └── test_api.py
│
├── electron/
│   └── main.js
│
├── frontend/
│   ├── assets/
│   │   ├── candy_cane_x.png
│   │   └── christmas_wreath_o.png
│   ├── index.css
│   ├── index.html
│   └── script.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- [Python](https://www.python.org/downloads/)
- [Node.js](https://nodejs.org/)
- npm (included with Node.js)

### 1. Clone the repository

```bash
git clone https://github.com/RosarioGLara/Tic-Tac-Toe-Christmas-Edition.git
```

### 2. Navigate to the project directory

```bash
cd TicTacToe-Christmas
```

### 3. Install Node.js dependencies

```bash
npm install
```

### 4. Install Python dependencies

```bash
pip install flask flask-cors
```

### 5. Launch the application

```bash
npm start
```

Electron automatically starts the Flask backend and opens the desktop application.

## 🎮 How to Play
1. Launch the application.
2. Choose your Christmas character:
   - 🍬 Candy Cane (X)
   - 🎄 Christmas Wreath (O)
3. Click **Start Game**.
4. Select an available cell on the board.
5. Take turns against the computer until someone wins or the game ends in a draw.
6. Click **Restart** to play again!

## 📚 What I Learned

This project gave me the opportunity to explore:

- Implementing the Minimax algorithm in Python.
- Building a REST API using Flask.
- Connecting a JavaScript frontend to a Python backend.
- Communicating between different technologies through HTTP requests.
- Using Electron to turn a web-based application into a desktop application.
- Managing dependencies and version control with npm and Git.

---

**Made with ♡ and a little Christmas magic.** 🎅

<img width="365" height="462" alt="image" src="https://github.com/user-attachments/assets/f0567214-e602-41f1-83e7-09b78d957e47" />

