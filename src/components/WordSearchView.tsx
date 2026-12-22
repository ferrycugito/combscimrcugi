import React, { useState, useEffect, useRef } from 'react';
import { WordSearchData } from '../types';
import { Lock, Unlock, CheckCircle2, RotateCcw, Sparkles, KeyRound, AlertCircle } from 'lucide-react';

interface Props {
  puzzle: WordSearchData;
  isTeacherUnlocked: boolean;
  onOpenTeacherAuth: () => void;
  savedFoundWords?: string[];
  onWordsFoundChange?: (foundWords: string[]) => void;
}

interface CellPos {
  row: number;
  col: number;
}

export const WordSearchView: React.FC<Props> = ({
  puzzle,
  isTeacherUnlocked,
  onOpenTeacherAuth,
  savedFoundWords,
  onWordsFoundChange,
}) => {
  // Helper to compute cells for a list of words
  const getCellsForWords = React.useCallback((wordsList: string[]): Set<string> => {
    const cellSet = new Set<string>();
    if (!wordsList || wordsList.length === 0) return cellSet;

    // Use wordLocations if provided
    if (puzzle.wordLocations && puzzle.wordLocations.length > 0) {
      puzzle.wordLocations.forEach(loc => {
        if (wordsList.includes(loc.word.toUpperCase())) {
          const dr = Math.sign(loc.endRow - loc.startRow);
          const dc = Math.sign(loc.endCol - loc.startCol);
          const len = Math.max(
            Math.abs(loc.endRow - loc.startRow),
            Math.abs(loc.endCol - loc.startCol)
          );
          for (let i = 0; i <= len; i++) {
            cellSet.add(`${loc.startRow + dr * i},${loc.startCol + dc * i}`);
          }
        }
      });
    }

    // Grid search
    const dirs = [
      [0, 1], [0, -1], [1, 0], [-1, 0],
      [1, 1], [1, -1], [-1, 1], [-1, -1]
    ];
    const rows = puzzle.grid.length;
    const cols = puzzle.grid[0].length;

    puzzle.words.forEach(wItem => {
      const cleanW = wItem.word.toUpperCase().replace(/[^A-Z]/g, '');
      if (wordsList.includes(cleanW) || wordsList.includes(wItem.word.toUpperCase())) {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            for (const [dr, dc] of dirs) {
              let match = true;
              for (let i = 0; i < cleanW.length; i++) {
                const nr = r + dr * i;
                const nc = c + dc * i;
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || puzzle.grid[nr][nc] !== cleanW[i]) {
                  match = false;
                  break;
                }
              }
              if (match) {
                for (let i = 0; i < cleanW.length; i++) {
                  cellSet.add(`${r + dr * i},${c + dc * i}`);
                }
              }
            }
          }
        }
      }
    });

    return cellSet;
  }, [puzzle]);

  const [foundWords, setFoundWords] = useState<string[]>(() => savedFoundWords || []);
  const [foundWordCells, setFoundWordCells] = useState<Set<string>>(() => getCellsForWords(savedFoundWords || []));
  const [isRevealed, setIsRevealed] = useState(false);

  // Dedicated Password Protection State for Word Search Solution
  const [isSolutionUnlocked, setIsSolutionUnlocked] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);

  // Drag selection state
  const [isSelecting, setIsSelecting] = useState(false);
  const [selectionStart, setSelectionStart] = useState<CellPos | null>(null);
  const [selectionEnd, setSelectionEnd] = useState<CellPos | null>(null);
  
  // Feedback toast
  const [toast, setToast] = useState<string | null>(null);

  const gridRef = useRef<HTMLDivElement>(null);

  // Sync if puzzle changes
  useEffect(() => {
    if (savedFoundWords && savedFoundWords.length > 0) {
      setFoundWords(savedFoundWords);
      setFoundWordCells(getCellsForWords(savedFoundWords));
    } else {
      setFoundWords([]);
      setFoundWordCells(new Set());
    }
    setIsRevealed(false);
    setIsSelecting(false);
    setSelectionStart(null);
    setSelectionEnd(null);
  }, [puzzle.id]);

  const updateFoundWords = (newWords: string[]) => {
    setFoundWords(newWords);
    setFoundWordCells(getCellsForWords(newWords));
    if (onWordsFoundChange) {
      onWordsFoundChange(newWords);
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

  // Compute teacher solution cells
  const teacherSolutionCells = React.useMemo(() => {
    const solutionSet = new Set<string>();
    
    // First use wordLocations if provided
    if (puzzle.wordLocations && puzzle.wordLocations.length > 0) {
      puzzle.wordLocations.forEach(loc => {
        const dr = Math.sign(loc.endRow - loc.startRow);
        const dc = Math.sign(loc.endCol - loc.startCol);
        const len = Math.max(
          Math.abs(loc.endRow - loc.startRow),
          Math.abs(loc.endCol - loc.startCol)
        );
        for (let i = 0; i <= len; i++) {
          solutionSet.add(`${loc.startRow + dr * i},${loc.startCol + dc * i}`);
        }
      });
      return solutionSet;
    }

    // Fallback: search grid for all words
    const dirs = [
      [0, 1], [0, -1], [1, 0], [-1, 0],
      [1, 1], [1, -1], [-1, 1], [-1, -1]
    ];
    const rows = puzzle.grid.length;
    const cols = puzzle.grid[0].length;

    puzzle.words.forEach(wItem => {
      const cleanW = wItem.word.toUpperCase().replace(/[^A-Z]/g, '');
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          for (const [dr, dc] of dirs) {
            let match = true;
            for (let i = 0; i < cleanW.length; i++) {
              const nr = r + dr * i;
              const nc = c + dc * i;
              if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || puzzle.grid[nr][nc] !== cleanW[i]) {
                match = false;
                break;
              }
            }
            if (match) {
              for (let i = 0; i < cleanW.length; i++) {
                solutionSet.add(`${r + dr * i},${c + dc * i}`);
              }
            }
          }
        }
      }
    });

    return solutionSet;
  }, [puzzle]);

  const showToastMsg = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
    }, 2500);
  };

  const handleReset = () => {
    updateFoundWords([]);
    setIsRevealed(false);
    setIsSelecting(false);
    setSelectionStart(null);
    setSelectionEnd(null);
  };

  const toggleWordFound = (wordUpper: string) => {
    if (foundWords.includes(wordUpper)) {
      updateFoundWords(foundWords.filter(w => w !== wordUpper));
    } else {
      updateFoundWords([...foundWords, wordUpper]);
      showToastMsg(`Marked "${wordUpper}" as found!`);
    }
  };

  // Helper to get line of cells between start and end
  const getLineCells = (start: CellPos, end: CellPos): CellPos[] => {
    const dr = end.row - start.row;
    const dc = end.col - start.col;
    const steps = Math.max(Math.abs(dr), Math.abs(dc));
    
    if (steps === 0) return [start];

    // Check if line is horizontal, vertical, or 45-degree diagonal
    if (start.row !== end.row && start.col !== end.col && Math.abs(dr) !== Math.abs(dc)) {
      return [start];
    }

    const rStep = dr === 0 ? 0 : dr / steps;
    const cStep = dc === 0 ? 0 : dc / steps;

    const cells: CellPos[] = [];
    for (let i = 0; i <= steps; i++) {
      cells.push({
        row: Math.round(start.row + rStep * i),
        col: Math.round(start.col + cStep * i)
      });
    }
    return cells;
  };

  // Active selection line cells
  const activeLineCells = React.useMemo(() => {
    if (!selectionStart || !selectionEnd) return [];
    return getLineCells(selectionStart, selectionEnd);
  }, [selectionStart, selectionEnd]);

  const activeLineSet = React.useMemo(() => {
    return new Set(activeLineCells.map(c => `${c.row},${c.col}`));
  }, [activeLineCells]);

  // Handle start selection
  const handleCellMouseDown = (row: number, col: number) => {
    setIsSelecting(true);
    setSelectionStart({ row, col });
    setSelectionEnd({ row, col });
  };

  // Handle drag hover
  const handleCellMouseEnter = (row: number, col: number) => {
    if (isSelecting && selectionStart) {
      setSelectionEnd({ row, col });
    }
  };

  // Process word match on selection end
  const processSelection = () => {
    if (!selectionStart || !selectionEnd) {
      setIsSelecting(false);
      return;
    }

    const line = getLineCells(selectionStart, selectionEnd);
    if (line.length > 1) {
      const selectedStr = line.map(c => puzzle.grid[c.row][c.col]).join('');
      const reversedStr = selectedStr.split('').reverse().join('');

      // Find matching word
      const matchedItem = puzzle.words.find(w => {
        const cleanW = w.word.toUpperCase().replace(/[^A-Z]/g, '');
        return cleanW === selectedStr || cleanW === reversedStr;
      });

      if (matchedItem) {
        const wordUpper = matchedItem.word.toUpperCase();
        if (!foundWords.includes(wordUpper)) {
          const newFound = [...foundWords, wordUpper];
          updateFoundWords(newFound);
          showToastMsg(`🎉 Found "${wordUpper}"!`);
        }
      }
    }

    setIsSelecting(false);
    setSelectionStart(null);
    setSelectionEnd(null);
  };

  // Touch handlers for mobile/tablet drag support
  const handleTouchStart = (row: number, col: number) => {
    setIsSelecting(true);
    setSelectionStart({ row, col });
    setSelectionEnd({ row, col });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isSelecting || !selectionStart) return;
    const touch = e.touches[0];
    const target = document.elementFromPoint(touch.clientX, touch.clientY);
    if (target) {
      const rAttr = target.getAttribute('data-row');
      const cAttr = target.getAttribute('data-col');
      if (rAttr !== null && cAttr !== null) {
        const r = parseInt(rAttr, 10);
        const c = parseInt(cAttr, 10);
        if (!isNaN(r) && !isNaN(c)) {
          setSelectionEnd({ row: r, col: c });
        }
      }
    }
  };

  return (
    <div className="space-y-6 select-none" onMouseUp={processSelection} onTouchEnd={processSelection}>
      
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center space-x-2 font-bold text-sm animate-bounce">
          <Sparkles className="w-5 h-5 text-amber-300" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
              Interactive Word Search
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">{puzzle.title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Drag mouse or touch across letters (horizontally, vertically, or diagonally) to select hidden keywords.
          </p>
        </div>

        <div className="no-print flex items-center flex-wrap gap-2">
          <button
            onClick={handleReset}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Game</span>
          </button>

          <button
            onClick={toggleReveal}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer ${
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
                ? (isRevealed ? 'Hide Solution' : 'Reveal Solution (Teacher)')
                : 'Reveal Solution (Teacher Password Required)'}
            </span>
          </button>
        </div>
      </div>

      {/* Grid and Words list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Letter Grid */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col items-center">
          <div
            ref={gridRef}
            onTouchMove={handleTouchMove}
            className="grid gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-3 rounded-2xl max-w-full overflow-auto touch-none"
            style={{
              gridTemplateColumns: `repeat(${puzzle.gridSize.cols}, minmax(28px, 38px))`,
            }}
          >
            {puzzle.grid.map((rowArr, rIdx) =>
              rowArr.map((char, cIdx) => {
                const key = `${rIdx},${cIdx}`;
                const isSelected = activeLineSet.has(key);
                const isFound = foundWordCells.has(key);
                const isTeacherSolution = isRevealed && isSolutionUnlocked && teacherSolutionCells.has(key);

                let cellStyle = 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700/80 hover:bg-blue-50 dark:hover:bg-blue-900/40';

                if (isSelected) {
                  cellStyle = 'bg-blue-500 text-white border-blue-600 font-black shadow-md scale-105 z-10';
                } else if (isTeacherSolution) {
                  cellStyle = 'bg-amber-500 text-white border-amber-600 font-bold shadow-xs';
                } else if (isFound) {
                  cellStyle = 'bg-emerald-500 text-white border-emerald-600 font-bold shadow-xs';
                }

                return (
                  <div
                    key={key}
                    data-row={rIdx}
                    data-col={cIdx}
                    onMouseDown={() => handleCellMouseDown(rIdx, cIdx)}
                    onMouseEnter={() => handleCellMouseEnter(rIdx, cIdx)}
                    onTouchStart={() => handleTouchStart(rIdx, cIdx)}
                    className={`w-full aspect-square rounded-lg flex items-center justify-center font-mono font-bold text-sm border transition-all duration-150 select-none cursor-pointer ${cellStyle}`}
                  >
                    {char}
                  </div>
                );
              })
            )}
          </div>
          <div className="mt-3 text-2xs text-slate-400 dark:text-slate-500 text-center">
            💡 Tip: Drag across or touch start-to-end to highlight words
          </div>
        </div>

        {/* Word Checklist */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500">
              Keywords to Find ({foundWords.length} / {puzzle.words.length})
            </h4>
            {foundWords.length === puzzle.words.length && (
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-300 dark:border-emerald-800">
                <CheckCircle2 className="w-4 h-4" />
                <span>All Found! 🎉</span>
              </span>
            )}
          </div>

          <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
            {puzzle.words.map((item, idx) => {
              const wordUpper = item.word.toUpperCase();
              const isFound = foundWords.includes(wordUpper) || (isRevealed && isSolutionUnlocked);

              return (
                <div
                  key={idx}
                  onClick={() => toggleWordFound(wordUpper)}
                  className={`p-3 rounded-xl border text-xs cursor-pointer transition flex items-start justify-between gap-2 ${
                    isFound
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div>
                    <span className={`font-bold font-mono text-sm block mb-0.5 ${isFound ? 'line-through decoration-2 text-emerald-700 dark:text-emerald-300' : ''}`}>
                      {wordUpper}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 text-2xs block">{item.clue}</span>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition ${
                      isFound
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {isFound && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Password Protection Modal for Word Search Solution */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-amber-100 dark:bg-amber-900/40 rounded-xl text-amber-600 dark:text-amber-400 shrink-0">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                  Word Search Solution Protection
                </h3>
                <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold">
                  Password Required to Reveal Hidden Solution
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Students must find keywords independently. Please enter Mr. Ferry's teacher password to reveal the complete answer key on the grid.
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
