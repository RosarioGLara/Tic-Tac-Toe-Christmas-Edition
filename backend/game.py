class TicTacToe:
    def __init__(self, human_symbol):
        self.board = ["_" for i in range(9)]
        self.humanSymbol = human_symbol
        self.computerSymbol = "O" if human_symbol == "X" else "X"

    def print_board(self):
        for i in range(0,9,3):
            print(self.board[i], self.board[i+1], self.board[i+2])

    def make_move(self, move, symbol):
        if move not in self.get_available_movements():
            return False
        self.board[move] = symbol
        return True
    
    def check_win(self):
        possible_wins = [["X", "X", "X"], ["O", "O", "O"]]
        # diagonals:
        if [self.board[0], self.board[4], self.board[8]] in possible_wins:
            return True, self.board[0]

        if [self.board[2], self.board[4], self.board[6]] in possible_wins:
            return True, self.board[2]

        # rows:
        for i in range(0, 7, 3):
            curr = [self.board[i], self.board[i+1], self.board[i+2]]
            if curr in possible_wins:
                return True, self.board[i]

        # columns:
        for i in range(0,3,1):
            curr = [self.board[i], self.board[i+3], self.board[i+6]]
            if curr in possible_wins:
                return True, self.board[i]

        return False, None

    def board_is_full(self):
        for i in self.board:
            if i == "_":
                return False

        return True

    def get_available_movements(self):
        return [i for i, val in enumerate(self.board) if val == "_"]

    def minmax(self, isMaximizingPlayer):
        won, player = self.check_win()
        # base cases
        if won and player == self.computerSymbol:
            return 10

        if won and player == self.humanSymbol:
            return -10

        if self.board_is_full():
            return 0

        if isMaximizingPlayer:
            best_score = float('-inf')
            for cell in self.get_available_movements():
                self.board[cell] = self.computerSymbol
                score = self.minmax(False)
                self.board[cell] = "_"
                best_score = max(score, best_score)
            return best_score

        best_score = float("inf")
        for cell in self.get_available_movements():
            self.board[cell] = self.humanSymbol
            score = self.minmax(True)
            self.board[cell] = "_"
            best_score = min(score, best_score)
        return best_score

    def get_best_move(self):
        best_score = float('-inf')
        best_move = None

        for move in self.get_available_movements():
            self.board[move] = self.computerSymbol
            score = self.minmax(False)
            self.board[move] = "_"

            if score > best_score:
                best_score = score
                best_move = move

        return best_move