const selectionScreen = document.getElementById("selection-screen");
const gameScreen = document.getElementById("game-screen");

const candyCane = document.getElementById("candy-cane");
const christmasWreath = document.getElementById("christmas-wreath");

const startButton = document.getElementById("start-game");
const restartButton = document.getElementById("restart-game");

const cells = document.querySelectorAll(".cell");
const gameStatus = document.getElementById("game-status");

const API_URL = "http://127.0.0.1:5000";

let selectedCharacter = null;
let playerSymbol = null;

let gameOver = false;
let processingMove = false;


function selectCharacter(character) {

    candyCane.classList.remove("selected");
    christmasWreath.classList.remove("selected");

    character.classList.add("selected");

}


// Candy Cane = X
candyCane.addEventListener("click", function() {

    selectedCharacter = "candy-cane";
    playerSymbol = "X";

    selectCharacter(candyCane);

});


// Christmas Wreath = O
christmasWreath.addEventListener("click", function() {

    selectedCharacter = "christmas-wreath";
    playerSymbol = "O";

    selectCharacter(christmasWreath);

});


// start game

async function startGame() {

    if (selectedCharacter === null) {
        alert("Please choose your character first! 🎄");
        return;
    }

    startButton.disabled = true;

    try {

        const response = await fetch(`${API_URL}/start`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                human_symbol: playerSymbol
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Could not start the game.");
        }

        console.log("New game:", data);

        gameOver = false;

        updateBoard(data.board);
        updateGameStatus(data.status);
        updateCellAvailability(data.board);

        selectionScreen.style.display = "none";
        gameScreen.style.display = "block";

    } catch (error) {

        console.error("Start game error:", error);
        alert("Could not connect to the game server. Make sure Flask is running!");

    } finally {

        startButton.disabled = false;

    }

}

startButton.addEventListener("click", startGame);


// handle player movement

cells.forEach(function(cell) {

    cell.addEventListener("click", async function() {

        if (gameOver || processingMove) {
            return;
        }

        const position = Number(cell.dataset.index);

        processingMove = true;

        // Prevent multiple moves while Python is processing.
        cells.forEach(function(button) {
            button.disabled = true;
        });

        try {

            const response = await fetch(`${API_URL}/move`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    position: position
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Invalid move.");
            }

            console.log("Updated game:", data);

            // Display Python's updated board.
            updateBoard(data.board);

            // Display the result.
            updateGameStatus(data.status);

            // Enable only available cells.
            updateCellAvailability(data.board);

        } catch (error) {

            console.error("Move error:", error);
            alert(error.message);

        } finally {

            processingMove = false;

            // Restore the correct cell availability.
            updateCellAvailabilityFromUI();

        }

    });

});


// display the board
function updateBoard(boardData) {

    cells.forEach(function(cell, index) {

        // Remove previous images.
        cell.innerHTML = "";

        const symbol = boardData[index];

        // Leave empty positions blank.
        if (symbol === "_") {
            return;
        }

        const image = document.createElement("img");

        if (symbol === "X") {

            image.src = "./assets/candy_cane_x.png";
            image.alt = "Candy Cane";

        } else if (symbol === "O") {

            image.src = "./assets/christmas_wreath_o.png";
            image.alt = "Christmas Wreath";

        }

        image.classList.add("game-piece");

        cell.appendChild(image);

    });

}


// update game status

function updateGameStatus(status) {

    if (status === "human_win") {

        gameOver = true;
        gameStatus.textContent = "You won! Merry Christmas! 🎄";

    } else if (status === "computer_win") {

        gameOver = true;
        gameStatus.textContent = "The computer won! Better luck next time!";

    } else if (status === "draw") {

        gameOver = true;
        gameStatus.textContent = "It's a draw! ♡";

    } else {

        gameOver = false;
        gameStatus.textContent = "Your turn!";

    }

}


// update cell availability
function updateCellAvailability(boardData) {

    cells.forEach(function(cell, index) {

        const occupied = boardData[index] !== "_";

        cell.disabled = occupied || gameOver;

    });

}


// Used after a request finishes.
function updateCellAvailabilityFromUI() {

    cells.forEach(function(cell) {

        const occupied = cell.querySelector("img") !== null;

        cell.disabled = occupied || gameOver;

    });

}

// restart game

async function restartGame() {

    if (processingMove) {
        return;
    }

    restartButton.disabled = true;

    try {

        const response = await fetch(`${API_URL}/start`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                human_symbol: playerSymbol
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Could not restart the game.");
        }

        console.log("Game restarted:", data);

        gameOver = false;

        updateBoard(data.board);
        updateGameStatus(data.status);
        updateCellAvailability(data.board);

    } catch (error) {

        console.error("Restart error:", error);
        alert("Could not restart the game. Check your Flask server.");

    } finally {

        restartButton.disabled = false;

    }

}

restartButton.addEventListener("click", restartGame);
