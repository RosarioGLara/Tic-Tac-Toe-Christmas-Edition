
from flask import Flask, request, jsonify
from flask_cors import CORS

from game import TicTacToe

app = Flask(__name__)
CORS(app)

# Current game instance
game = None


def get_game_status():

    won, winner = game.check_win()

    if won:
        if winner == game.humanSymbol:
            return "human_win"

        return "computer_win"

    if game.board_is_full():
        return "draw"

    return "playing"


@app.route("/start", methods=["POST"])
def start_game():

    global game

    data = request.get_json()

    human_symbol = data.get("human_symbol")

    if human_symbol not in ["X", "O"]:
        return jsonify({"error": "Invalid character selection"}), 400

    # Create a new game
    game = TicTacToe(human_symbol)

    return jsonify({
        "board": game.board,
        "human_symbol": game.humanSymbol,
        "computer_symbol": game.computerSymbol,
        "status": "playing"
    })


@app.route("/move", methods=["POST"])
def make_player_move():

    if game is None:
        return jsonify({"error": "Start a game first"}), 400

    data = request.get_json()

    position = data.get("position")

    if not isinstance(position, int) or isinstance(position, bool):
        return jsonify({"error": "Position must be an integer"}), 400

    if position < 0 or position > 8:
        return jsonify({"error": "Invalid position"}), 400

    if get_game_status() != "playing":
        return jsonify({"error": "The game has already ended"}), 400

    # Make the human's move
    if not game.make_move(position, game.humanSymbol):
        return jsonify({"error": "This cell is already occupied"}), 400

    status = get_game_status()

    # If the human hasn't won or drawn, let the computer play
    if status == "playing":

        computer_move = game.get_best_move()

        if computer_move is not None:
            game.make_move(computer_move, game.computerSymbol)

        status = get_game_status()

    return jsonify({
        "board": game.board,
        "computer_symbol": game.computerSymbol,
        "human_symbol": game.humanSymbol,
        "status": status
    })

@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({"status": "healthy"}), 200

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
