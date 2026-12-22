import React, { useState, useEffect } from 'react';
import { CrosswordData } from '../types';
import { Lock, Unlock, CheckCircle2, RotateCcw, Award, KeyRound, AlertCircle } from 'lucide-react';

interface CrosswordScore {
  score: number;
  total: number;
  lettersCorrect: number;
  totalLetters: number;
  wordsCorrect: number;
  totalWords: number;
}

interface Props {
  puzzle: CrosswordData;
  isTeacherUnlocked: boolean;
  onOpenTeacherAuth: () => void;
  savedGrid?: string[][];
  onGridChange?: (grid: string[][], score: CrosswordScore) => void;
}

export const CrosswordView: React.FC<Props> = ({
  puzzle,
  isTeacherUnlocked,
  onOpenTeacherAuth,
  savedGrid,
  onGridChange,
}) => {
  const { rows, cols } = puzzle.gridSize;
  const [internalGrid, setInternalGrid] = useState<string[][]>(() =>
    savedGrid || Array(rows).fill(null).map(() => Array(cols).fill(''))
  );
  
  const gridState = savedGrid || internalGrid;
  const [selectedClueNum, setSelectedClueNum] = useState<number | null>(null);
  const [activeDirection, setActiveDirection] = useState<'across' | 'down'>('across');
  const [activeCell, setActiveCell] = useState<{ r: number; c: number } | null>(null);
  const inputRefs = React.useRef<Record<string, HTMLInputElement | null>>({});

  const [isRevealed, setIsRevealed] = useState(false);
  const [checkResults, setCheckResults] = useState<{ correct: number; total: number; wordsCorrect: number; totalWords: number } | null>(null);

  // Dedicated Password Protection State
  const [isSolutionUnlocked, setIsSolutionUnlocked] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);

  // Build matrix of answers and numbers
  const solutionMatrix = React.useMemo(() => {
    const mat = Array(rows).fill(null).map(() => Array(cols).fill(''));
    puzzle.clues.forEach((clue) => {
      const len = clue.answer.length;
      for (let i = 0; i < len; i++) {
        const r = clue.direction === 'across' ? clue.row : clue.row + i;
        const c = clue.direction === 'across' ? clue.col + i : clue.col;
        if (r < rows && c < cols) {
          mat[r][c] = clue.answer[i].toUpperCase();
        }
      }
    });
    return mat;
  }, [puzzle, rows, cols]);

  const numberMatrix: (number | null)[][] = React.useMemo(() => {
    const mat = Array(rows).fill(null).map(() => Array(cols).fill(null));
    puzzle.clues.forEach((clue) => {
      if (clue.row < rows && clue.col < cols) {
        mat[clue.row][clue.col] = clue.number;
      }
    });
    return mat;
  }, [puzzle, rows, cols]);

  const getCluesForCell = React.useCallback((r: number, c: number) => {
    const across = puzzle.clues.find(clue => {
      if (clue.direction !== 'across') return false;
      return clue.row === r && c >= clue.col && c < clue.col + clue.answer.length;
    });
    const down = puzzle.clues.find(clue => {
      if (clue.direction !== 'down') return false;
      return clue.col === c && r >= clue.row && r < clue.row + clue.answer.length;
    });
    return { across, down };
  }, [puzzle]);

  // Set of cells that belong to currently active clue
  const activeWordCells = React.useMemo(() => {
    const cellSet = new Set<string>();
    let activeClue = puzzle.clues.find(c => c.number === selectedClueNum && c.direction === activeDirection);
    if (!activeClue && activeCell) {
      const { across, down } = getCluesForCell(activeCell.r, activeCell.c);
      activeClue = activeDirection === 'across' ? (across || down) : (down || across);
    }
    if (activeClue) {
      for (let i = 0; i < activeClue.answer.length; i++) {
        const r = activeClue.direction === 'across' ? activeClue.row : activeClue.row + i;
        const c = activeClue.direction === 'across' ? activeClue.col + i : activeClue.col;
        cellSet.add(`${r}-${c}`);
      }
    }
    return cellSet;
  }, [puzzle, selectedClueNum, activeDirection, activeCell, getCluesForCell]);

  const computeScore = (currentGrid: string[][]): CrosswordScore => {
    let lettersCorrect = 0;
    let totalLetters = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (solutionMatrix[r][c]) {
          totalLetters++;
          if (currentGrid[r]?.[c]?.toUpperCase() === solutionMatrix[r][c]) {
            lettersCorrect++;
          }
        }
      }
    }

    let wordsCorrect = 0;
    puzzle.clues.forEach((clue) => {
      let wordMatches = true;
      for (let i = 0; i < clue.answer.length; i++) {
        const r = clue.direction === 'across' ? clue.row : clue.row + i;
        const c = clue.direction === 'across' ? clue.col + i : clue.col;
        if (currentGrid[r]?.[c]?.toUpperCase() !== clue.answer[i].toUpperCase()) {
          wordMatches = false;
          break;
        }
      }
      if (wordMatches) wordsCorrect++;
    });

    return {
      score: wordsCorrect,
      total: puzzle.clues.length,
      lettersCorrect,
      totalLetters,
      wordsCorrect,
      totalWords: puzzle.clues.length,
    };
  };

  // Reset grid when puzzle changes
  useEffect(() => {
    if (!savedGrid) {
      const empty = Array(rows).fill(null).map(() => Array(cols).fill(''));
      setInternalGrid(empty);
      if (onGridChange) {
        onGridChange(empty, computeScore(empty));
      }
    }
    setIsRevealed(false);
    setCheckResults(null);
    setSelectedClueNum(null);
    setActiveCell(null);
  }, [puzzle.id, rows, cols]);

  const focusCell = (r: number, c: number) => {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (!solutionMatrix[r]?.[c]) return;
    setActiveCell({ r, c });
    const key = `${r}-${c}`;
    const el = inputRefs.current[key];
    if (el) {
      el.focus();
      el.select();
    }
  };

  const getNextCell = (r: number, c: number, dir: 'across' | 'down') => {
    if (dir === 'across') {
      const nextC = c + 1;
      if (nextC < cols && solutionMatrix[r]?.[nextC]) {
        return { r, c: nextC };
      }
    } else {
      const nextR = r + 1;
      if (nextR < rows && solutionMatrix[nextR]?.[c]) {
        return { r: nextR, c };
      }
    }
    return null;
  };

  const getPrevCell = (r: number, c: number, dir: 'across' | 'down') => {
    if (dir === 'across') {
      const prevC = c - 1;
      if (prevC >= 0 && solutionMatrix[r]?.[prevC]) {
        return { r, c: prevC };
      }
    } else {
      const prevR = r - 1;
      if (prevR >= 0 && solutionMatrix[prevR]?.[c]) {
        return { r: prevR, c };
      }
    }
    return null;
  };

  const handleCellClick = (r: number, c: number) => {
    const { across, down } = getCluesForCell(r, c);
    if (activeCell && activeCell.r === r && activeCell.c === c) {
      if (across && down) {
        const nextDir = activeDirection === 'across' ? 'down' : 'across';
        setActiveDirection(nextDir);
        const clue = nextDir === 'across' ? across : down;
        setSelectedClueNum(clue ? clue.number : null);
      }
    } else {
      setActiveCell({ r, c });
      if (activeDirection === 'across' && across) {
        setSelectedClueNum(across.number);
      } else if (activeDirection === 'down' && down) {
        setSelectedClueNum(down.number);
      } else if (across) {
        setActiveDirection('across');
        setSelectedClueNum(across.number);
      } else if (down) {
        setActiveDirection('down');
        setSelectedClueNum(down.number);
      }
    }
  };

  const handleCellChange = (r: number, c: number, val: string) => {
    const char = val.slice(-1).toUpperCase();
    const newGrid = gridState.map((rowArr, rowIndex) =>
      rowArr.map((cellVal, colIndex) => (rowIndex === r && colIndex === c ? char : cellVal))
    );
    setInternalGrid(newGrid);
    setCheckResults(null);
    if (onGridChange) {
      onGridChange(newGrid, computeScore(newGrid));
    }

    // Auto-advance cursor to next cell in current direction when letter is typed
    if (char && char.match(/[A-Z0-9]/)) {
      const next = getNextCell(r, c, activeDirection);
      if (next) {
        focusCell(next.r, next.c);
      }
    }
  };

  const handleKeyDown = (r: number, c: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!gridState[r][c]) {
        const prev = getPrevCell(r, c, activeDirection);
        if (prev) {
          e.preventDefault();
          const newGrid = gridState.map((rowArr, rowIndex) =>
            rowArr.map((cellVal, colIndex) => (rowIndex === prev.r && colIndex === prev.c ? '' : cellVal))
          );
          setInternalGrid(newGrid);
          if (onGridChange) {
            onGridChange(newGrid, computeScore(newGrid));
          }
          focusCell(prev.r, prev.c);
        }
      }
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveDirection('across');
      focusCell(r, c + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveDirection('across');
      focusCell(r, c - 1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveDirection('down');
      focusCell(r + 1, c);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveDirection('down');
      focusCell(r - 1, c);
    } else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      const { across, down } = getCluesForCell(r, c);
      if (across && down) {
        const nextDir = activeDirection === 'across' ? 'down' : 'across';
        setActiveDirection(nextDir);
        const clue = nextDir === 'across' ? across : down;
        setSelectedClueNum(clue ? clue.number : null);
      }
    }
  };

  const handleClueClick = (clue: { number: number; direction: 'across' | 'down'; row: number; col: number }) => {
    setSelectedClueNum(clue.number);
    setActiveDirection(clue.direction);
    focusCell(clue.row, clue.col);
  };

  const handleCheckAnswers = () => {
    const calculated = computeScore(gridState);
    setCheckResults({
      correct: calculated.lettersCorrect,
      total: calculated.totalLetters,
      wordsCorrect: calculated.wordsCorrect,
      totalWords: calculated.totalWords
    });
    if (onGridChange) {
      onGridChange(gridState, calculated);
    }
  };

  const handleClear = () => {
    const empty = Array(rows).fill(null).map(() => Array(cols).fill(''));
    setInternalGrid(empty);
    setIsRevealed(false);
    setCheckResults(null);
    if (onGridChange) {
      onGridChange(empty, computeScore(empty));
    }
  };

  const toggleReveal = () => {
    if (isSolutionUnlocked) {
      setIsRevealed(!isRevealed);
    } else {
      setPasswordInput('');
      setPasswordError(false);
      setIsPasswordModalOpen(true);
    }
  };

  const handleVerifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'kenji04') {
      setIsSolutionUnlocked(true);
      setIsRevealed(true);
      setPasswordError(false);
      setIsPasswordModalOpen(false);
      setPasswordInput('');
    } else {
      setPasswordError(true);
    }
  };

  const acrossClues = puzzle.clues.filter((c) => c.direction === 'across');
  const downClues = puzzle.clues.filter((c) => c.direction === 'down');

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 text-xs font-bold uppercase tracking-wider">
              Must-Have Interactive Worksheet
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">{puzzle.title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Fill in the squares using past paper scientific vocabulary.
          </p>
        </div>

        <div className="no-print flex items-center flex-wrap gap-2">
          <button
            onClick={handleCheckAnswers}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center space-x-1.5 shadow-xs"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Check Puzzle</span>
          </button>

          <button
            onClick={handleClear}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold transition flex items-center space-x-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Clear Grid</span>
          </button>

          <button
            onClick={toggleReveal}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              isRevealed && isSolutionUnlocked
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 hover:bg-amber-200'
            }`}
          >
            {isSolutionUnlocked ? (
              isRevealed ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />
            ) : (
              <Lock className="w-4 h-4 text-amber-600" />
            )}
            <span>
              {isSolutionUnlocked
                ? (isRevealed ? 'Hide Solution' : 'Reveal Answers (Teacher)')
                : 'Reveal Answers (Teacher Password Required)'}
            </span>
          </button>
        </div>
      </div>

      {/* Score notification */}
      {checkResults && (
        <div className="no-print bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 p-4 rounded-xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Award className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <div>
              <p className="text-sm font-bold text-blue-900 dark:text-blue-200">
                Crossword Completion: {checkResults.wordsCorrect} / {checkResults.totalWords} Clues Solved ({checkResults.correct} / {checkResults.total} Letters)
              </p>
              <p className="text-xs text-blue-700 dark:text-blue-300">
                {checkResults.wordsCorrect === checkResults.totalWords
                  ? 'Outstanding! All crossword clues solved and counted towards your total score!'
                  : 'Great effort! Complete the remaining clues to earn all crossword points toward your total score.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Grid and Clues Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Crossword Grid */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center">
          <div
            className="grid gap-1 bg-slate-800 p-2 rounded-xl max-w-full overflow-auto"
            style={{
              gridTemplateColumns: `repeat(${cols}, minmax(32px, 42px))`,
            }}
          >
            {Array.from({ length: rows }).map((_, r) =>
              Array.from({ length: cols }).map((_, c) => {
                const isPart = Boolean(solutionMatrix[r][c]);
                const clueNum = numberMatrix[r][c];
                const userVal = gridState[r][c];
                const correctVal = solutionMatrix[r][c];
                const displayVal = isRevealed && isSolutionUnlocked ? correctVal : userVal;
                const isWrong = checkResults && isPart && userVal && userVal !== correctVal && !isRevealed;
                const isActiveCell = activeCell?.r === r && activeCell?.c === c;
                const isInActiveWord = activeWordCells.has(`${r}-${c}`);

                if (!isPart) {
                  return (
                    <div
                      key={`${r}-${c}`}
                      className="w-full aspect-square bg-slate-950/90 rounded-md"
                    />
                  );
                }

                return (
                  <div
                    key={`${r}-${c}`}
                    onClick={() => handleCellClick(r, c)}
                    className={`relative w-full aspect-square rounded-md shadow-xs flex items-center justify-center border transition-all cursor-pointer ${
                      isActiveCell
                        ? 'bg-amber-100 dark:bg-amber-900/60 ring-2 ring-blue-500 border-blue-400 z-10 scale-105'
                        : isInActiveWord
                        ? 'bg-blue-50/90 dark:bg-blue-950/70 border-blue-300 dark:border-blue-700'
                        : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 hover:border-blue-300'
                    }`}
                  >
                    {clueNum !== null && (
                      <span className={`absolute top-0.5 left-1 text-[9px] font-bold select-none ${
                        isActiveCell ? 'text-blue-700 dark:text-blue-300' : 'text-blue-600 dark:text-blue-400'
                      }`}>
                        {clueNum}
                      </span>
                    )}

                    <input
                      ref={(el) => {
                        inputRefs.current[`${r}-${c}`] = el;
                      }}
                      type="text"
                      maxLength={1}
                      value={displayVal}
                      onChange={(e) => handleCellChange(r, c, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(r, c, e)}
                      onFocus={() => handleCellClick(r, c)}
                      readOnly={isRevealed && isSolutionUnlocked}
                      className={`w-full h-full text-center font-black text-sm uppercase bg-transparent outline-none cursor-pointer ${
                        isWrong
                          ? 'text-red-600 bg-red-50 dark:bg-red-900/30'
                          : isRevealed
                          ? 'text-emerald-700 dark:text-emerald-300 font-black'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    />
                  </div>
                );
              })
            )}
          </div>

          <div className="no-print mt-3 text-center text-[11px] text-slate-500 dark:text-slate-400 space-x-2">
            <span className="font-semibold text-blue-600 dark:text-blue-400">⌨ Keyboard Controls:</span>
            <span>Typing auto-advances cursor</span>
            <span>•</span>
            <span>Backspace navigates back</span>
            <span>•</span>
            <span>Arrows or Spacebar to change direction</span>
          </div>
        </div>

        {/* Clues Column */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          
          {/* Across Clues */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center justify-between">
              <span>Across Clues</span>
              <span className="text-[10px] font-normal text-slate-400">Click to focus word</span>
            </h4>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {acrossClues.map((clue) => {
                const isSelected = selectedClueNum === clue.number && activeDirection === 'across';
                return (
                  <div
                    key={`across-${clue.number}`}
                    onClick={() => handleClueClick(clue)}
                    className={`p-2 rounded-lg text-xs cursor-pointer transition ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-900/40 border border-blue-300 dark:border-blue-700 shadow-xs font-semibold'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800 border border-transparent'
                    }`}
                  >
                    <span className="font-bold text-blue-600 dark:text-blue-400 mr-1.5">
                      {clue.number}.
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">{clue.clue}</span>
                    {isRevealed && isSolutionUnlocked && (
                      <span className="ml-2 font-mono font-bold text-amber-600 dark:text-amber-400">
                        [{clue.answer}]
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Down Clues */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400 border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center justify-between">
              <span>Down Clues</span>
              <span className="text-[10px] font-normal text-slate-400">Click to focus word</span>
            </h4>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {downClues.map((clue) => {
                const isSelected = selectedClueNum === clue.number && activeDirection === 'down';
                return (
                  <div
                    key={`down-${clue.number}`}
                    onClick={() => handleClueClick(clue)}
                    className={`p-2 rounded-lg text-xs cursor-pointer transition ${
                      isSelected
                        ? 'bg-indigo-50 dark:bg-indigo-900/40 border border-indigo-300 dark:border-indigo-700 shadow-xs font-semibold'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800 border border-transparent'
                    }`}
                  >
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 mr-1.5">
                      {clue.number}.
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">{clue.clue}</span>
                    {isRevealed && isSolutionUnlocked && (
                      <span className="ml-2 font-mono font-bold text-amber-600 dark:text-amber-400">
                        [{clue.answer}]
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* Password Protection Modal for Crossword Solution */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-amber-100 dark:bg-amber-900/40 rounded-xl text-amber-600 dark:text-amber-400 shrink-0">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                  Crossword Solution Protection
                </h3>
                <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
                  Password Required to Reveal Complete Answers
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Students must solve clues independently. Please enter Mr. Ferry's teacher password to reveal all crossword answers.
            </p>

            <form onSubmit={handleVerifyPassword} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  Teacher Password
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      setPasswordError(false);
                    }}
                    placeholder="Enter password..."
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-mono tracking-widest outline-none focus:ring-2 focus:ring-amber-500"
                    autoFocus
                  />
                </div>
                {passwordError && (
                  <div className="flex items-center space-x-1.5 text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Incorrect password! Access restricted to Mr. Ferry.</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsPasswordModalOpen(false);
                    setPasswordError(false);
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-500 text-white shadow-sm transition flex items-center space-x-1.5 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Unlock Solution</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
