'use client'
import { Bona_Nova } from 'next/font/google';
import React from 'react'
import { useState } from 'react';

const page = () => {

  type Cell = 'X' | 'O' | null;

  let board: Cell[][] = []; // board is array of rows
  for (let i = 0; i < 3; i++) {
    let row: Cell[] = []; // row is an array of Cell
    for (let j = 0; j < 3; j++) {
      row.push(null);
    }
    board.push(row);
  }

  const [boardState, setBoardState] = useState(board);

  // type currentPlayer = 'X' | 'O'; 
  const [currentPlayer, setCurrentPlayer] = useState<Cell>("X");



  // funciton to handle user input
  const handleClick = (rowIndex: number, colIndex: number) => {

    //does two thigs, updates board state with x/o
    //toggles player

    //==========================start=======================

    //gotta make a new board copy, so we can safely change, maybe its like how we store temp while swapping in java
    //copy board

    // !!!!!!!!!!!!!! wrong !!!!!!!!!!!!!!!!! dont copy from initial board, copoy the updated boardstate dumbass
    //const newBoard = board.map(rows => [...rows])
    const newBoard = boardState.map(row => [...row]);

    //before handling click check if the move is valid, i.e, cell is empty
    //check in bored state, not board
    if (boardState[rowIndex][colIndex] != null) {
      return //early return
    }

    //handle click now

    // if(currentPlayer == 'X'){
    //   setCurrentPlayer('O');
    // }
    //   !!!!!!!!!!! this was hilariously wrong, never do this again !!!!!!!!!!!!!!! 

    //to handle click, 1st thing is set the current players symbol in the new board!!!!!!!!1
    newBoard[rowIndex][colIndex] = currentPlayer;

    //update the board, by updating the board state with the newBoard
    setBoardState(newBoard);

    //check winner 
    const result = checkWinner(newBoard);

    if (result === 'X' || result === 'O') {
      alert(result + " wins!"); // show winner
      // optionally, reset board or disable further clicks
    } else if (result === 'Tie') {
      alert("It's a tie!");
      setBoardState(board);
    }


    //okay, so new board has the value X or O now in a valid cell, we need to toggle the player
    //check who is currentplayer, and update with other
    if (currentPlayer === 'X') {
      setCurrentPlayer("O")
    } else {
      setCurrentPlayer("X");
    }

  }

  //================ winning / losing logic ========================
  //winning/losing - if any row/col/diagonal filled with consecutive X or O, the respective player wins, other loses
  //game end - if all cells filled, and no win/lose, end game 

  const checkWinner = (boardState: Cell[][]): Cell | 'Tie' | null => {

    for (let row of boardState) {
      if (row[0] !== null && row[0] == row[1] && row[1] == row[2]) {
        return row[0];
      }
    }
    for (let col = 0; col < 3; col++) {
      if (
        boardState[0][col] !== null &&
        boardState[0][col] == boardState[1][col] &&
        boardState[1][col] == boardState[2][col]
      ) {
        return boardState[0][col];
      }
    }
    if (boardState[0][0] != null &&
      boardState[0][0] == boardState[1][1] &&
      boardState[1][1] == boardState[2][2]
    ) { return boardState[0][0] }

    if (boardState[2][0] != null &&
      boardState[2][0] == boardState[1][1] &&
      boardState[1][1] == boardState[0][2]
    ) { return boardState[2][0] }

    if (boardState.every(row => row.every(cell => cell !== null))) return 'Tie';
    return null; // <---- THIS LINE IS REQUIRED
  };



  return (
    <div style={{ display: "inline-block", padding: '13px', height: '100vh', width: "100vw", backgroundColor: "grey" }}>
      {boardState.map((row, rowIndex) => (
        <div key={rowIndex} style={{ display: "flex" }}>
          {row.map((cell, colIndex) => (
            <div
              onClick={() => handleClick(rowIndex, colIndex)}  //wrap the on click in a anonymous function without arguments, so that it doesnt run immediately as code execute, it only runs when the button is clicked, when click, react calls the wrapper function, this wrapper function points to the actual funciton
              key={colIndex}
              style={{
                width: 50,
                height: 50,
                border: "1px solid grey",
                display: "flex",
                justifyContent: "center",
                backgroundColor: "pink",
                alignItems: "center",
                fontSize: "24px",
              }}
            >
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default page