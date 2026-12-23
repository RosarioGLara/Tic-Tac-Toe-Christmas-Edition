from backend.game import TicTacToe

game = TicTacToe()

while True:
    game.print_board()
    print("---------------")
    print("Select X or O: ")
    game.humanSymbol = input()
    if game.humanSymbol not in ["X", "O"]:
        print("Invalid Symbol")
        continue

    if game.humanSymbol == "X":
        game.computerSymbol = "O"
    else:
        game.computerSymbol = "X"

    while not game.check_win()[0] and not game.board_is_full():
        print("Human plays:")
        game.print_board()
        move = int(input(f"Select a number from {game.get_available_movements()}: "))
        game.make_move(move, game.humanSymbol)
        computer_best_move = game.get_best_move()
        game.make_move(computer_best_move, game.computerSymbol)

    break

print(f"Player {game.check_win()[1]} won!")
