how to make a tic tac toe game - obv will need websockets right

things in play :

1. board
2. two players
3. consecutive three symobols win
4. played turn by turn
5. winning logic, loosing logic
6. 9 tiles, 3x3 grid


Events

1. join_game	client → server	Player wants to play
2. assign_symbol	server → client	Tell player X/O 
3. player_move	client → server	Player clicked a cell
4. update_board	server → all clients	Broadcast new board state - use state
5. game_over	server → all clients	Send win/draw result
6. restart_game	client → server / server → clients	Optional, reset board