import React, { useState, useEffect } from 'react';
import { playClickSFX } from '../services/audioService';
import { Flag, Smile, Frown, Award, RotateCcw } from 'lucide-react';

interface Cell {
  x: number;
  y: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
}

export const Minesweeper: React.FC = () => {
  const GRID_SIZE = 9;
  const MINE_COUNT = 10;

  const [grid, setGrid] = useState<Cell[][]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [flagsLeft, setFlagsLeft] = useState(MINE_COUNT);
  const [timer, setTimer] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  const initBoard = () => {
    let board: Cell[][] = Array.from({ length: GRID_SIZE }, (_, y) =>
      Array.from({ length: GRID_SIZE }, (_, x) => ({
        x,
        y,
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        neighborMines: 0,
      }))
    );

    // Place mines randomly
    let placed = 0;
    while (placed < MINE_COUNT) {
      const rx = Math.floor(Math.random() * GRID_SIZE);
      const ry = Math.floor(Math.random() * GRID_SIZE);
      if (!board[ry][rx].isMine) {
        board[ry][rx].isMine = true;
        placed++;
      }
    }

    // Calculate neighbors
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        if (!board[y][x].isMine) {
          let count = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const ny = y + dy;
              const nx = x + dx;
              if (ny >= 0 && ny < GRID_SIZE && nx >= 0 && nx < GRID_SIZE) {
                if (board[ny][nx].isMine) count++;
              }
            }
          }
          board[y][x].neighborMines = count;
        }
      }
    }

    setGrid(board);
    setGameOver(false);
    setGameWon(false);
    setFlagsLeft(MINE_COUNT);
    setTimer(0);
    setTimerActive(false);
  };

  useEffect(() => {
    initBoard();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerActive && !gameOver && !gameWon) {
      interval = setInterval(() => {
        setTimer((t) => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, gameOver, gameWon]);

  const revealCell = (x: number, y: number) => {
    if (gameOver || gameWon) return;
    if (!timerActive) setTimerActive(true);

    const cell = grid[y][x];
    if (cell.isRevealed || cell.isFlagged) return;

    playClickSFX();

    let newGrid = grid.map((row) => row.map((c) => ({ ...c })));

    if (cell.isMine) {
      // Game Over
      newGrid.forEach((row) =>
        row.forEach((c) => {
          if (c.isMine) c.isRevealed = true;
        })
      );
      setGrid(newGrid);
      setGameOver(true);
      return;
    }

    // Flood reveal if 0 neighbors
    const revealRecursive = (cx: number, cy: number) => {
      if (cx < 0 || cx >= GRID_SIZE || cy < 0 || cy >= GRID_SIZE) return;
      const c = newGrid[cy][cx];
      if (c.isRevealed || c.isFlagged) return;

      c.isRevealed = true;

      if (c.neighborMines === 0) {
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx !== 0 || dy !== 0) revealRecursive(cx + dx, cy + dy);
          }
        }
      }
    };

    revealRecursive(x, y);
    setGrid(newGrid);

    // Check Win
    let unrevealedSafe = 0;
    newGrid.forEach((row) =>
      row.forEach((c) => {
        if (!c.isMine && !c.isRevealed) unrevealedSafe++;
      })
    );

    if (unrevealedSafe === 0) {
      setGameWon(true);
    }
  };

  const toggleFlag = (e: React.MouseEvent, x: number, y: number) => {
    e.preventDefault();
    if (gameOver || gameWon) return;

    const cell = grid[y][x];
    if (cell.isRevealed) return;

    playClickSFX();

    const newGrid = grid.map((row) => row.map((c) => ({ ...c })));
    const currentCell = newGrid[y][x];

    if (currentCell.isFlagged) {
      currentCell.isFlagged = false;
      setFlagsLeft((f) => f + 1);
    } else if (flagsLeft > 0) {
      currentCell.isFlagged = true;
      setFlagsLeft((f) => f - 1);
    }

    setGrid(newGrid);
  };

  return (
    <div className="flex-1 bg-slate-300 text-slate-900 font-mono p-4 flex flex-col items-center justify-between select-none">
      {/* Header Info Panel */}
      <div className="bg-slate-200 border-2 border-slate-400 p-2 rounded w-[280px] flex items-center justify-between shadow-inner mb-3">
        {/* Flag Count Digital */}
        <div className="bg-black text-red-600 font-extrabold text-xl px-2 py-0.5 border border-slate-600 font-mono">
          {flagsLeft.toString().padStart(3, '0')}
        </div>

        {/* Smiley Reset Button */}
        <button
          onClick={() => {
            playClickSFX();
            initBoard();
          }}
          className="p-1 bg-slate-200 hover:bg-slate-100 border-2 border-slate-400 rounded shadow active:border-slate-500"
        >
          {gameOver ? (
            <Frown className="w-6 h-6 text-red-600" />
          ) : gameWon ? (
            <Award className="w-6 h-6 text-yellow-600" />
          ) : (
            <Smile className="w-6 h-6 text-yellow-500" />
          )}
        </button>

        {/* Timer Digital */}
        <div className="bg-black text-red-600 font-extrabold text-xl px-2 py-0.5 border border-slate-600 font-mono">
          {timer.toString().padStart(3, '0')}
        </div>
      </div>

      {/* Grid Container */}
      <div className="bg-slate-400 p-1 border-2 border-slate-500 shadow-xl rounded">
        <div className="grid grid-cols-9 gap-1">
          {grid.map((row, y) =>
            row.map((cell, x) => (
              <button
                key={`${x}-${y}`}
                onClick={() => revealCell(x, y)}
                onContextMenu={(e) => toggleFlag(e, x, y)}
                className={`w-7 h-7 font-bold text-sm flex items-center justify-center rounded-xs transition ${
                  cell.isRevealed
                    ? 'bg-slate-200 border border-slate-300 shadow-inner'
                    : 'bg-slate-300 hover:bg-slate-200 border-2 border-t-white border-l-white border-b-slate-500 border-r-slate-500 active:border-slate-400'
                }`}
              >
                {cell.isFlagged ? (
                  <Flag className="w-3.5 h-3.5 text-red-600 fill-red-600" />
                ) : cell.isRevealed ? (
                  cell.isMine ? (
                    '💣'
                  ) : cell.neighborMines > 0 ? (
                    <span
                      className={
                        cell.neighborMines === 1
                          ? 'text-blue-600'
                          : cell.neighborMines === 2
                          ? 'text-emerald-700'
                          : cell.neighborMines === 3
                          ? 'text-red-600'
                          : 'text-purple-800'
                      }
                    >
                      {cell.neighborMines}
                    </span>
                  ) : (
                    ''
                  )
                ) : (
                  ''
                )}
              </button>
            ))
          )}
        </div>
      </div>

      {/* Status Bar */}
      <div className="mt-3 text-xs text-slate-700 font-bold">
        {gameOver ? (
          <span className="text-red-600 font-bold">GAME OVER! Click face to retry.</span>
        ) : gameWon ? (
          <span className="text-emerald-700 font-bold">YOU WON!! CONGRATULATIONS! 🎉</span>
        ) : (
          <span>Left click to reveal, Right click for flag.</span>
        )}
      </div>
    </div>
  );
};
