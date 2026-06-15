/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { UserMood } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Smile, 
  Flame, 
  Lightbulb, 
  Brain, 
  BatteryLow, 
  Zap, 
  Hourglass, 
  Check, 
  X,
  RefreshCw
} from 'lucide-react';
import { sounds } from '../utils/sound';

interface Props {
  mood: UserMood;
  onWarmUpComplete: (xpEarned: number) => void;
}

export default function WarmUps({ mood, onWarmUpComplete }: Props) {
  const isLowEnergy = mood === UserMood.TIRED || mood === UserMood.STRESSED;

  // --- LOW ENERGY GAME: Pattern Match Calm ---
  const [gridItems, setGridItems] = useState([
    { id: 1, symbol: '⭐', matched: false, flipped: false },
    { id: 2, symbol: '🌸', matched: false, flipped: false },
    { id: 3, symbol: '💎', matched: false, flipped: false },
    { id: 4, symbol: '🍀', matched: false, flipped: false },
    { id: 5, symbol: '⭐', matched: false, flipped: false },
    { id: 6, symbol: '🌸', matched: false, flipped: false },
    { id: 7, symbol: '💎', matched: false, flipped: false },
    { id: 8, symbol: '🍀', matched: false, flipped: false }
  ]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [calmScore, setCalmScore] = useState(0);

  useEffect(() => {
    if (isLowEnergy) {
      // Shuffle grid
      const shuffled = [...gridItems].sort(() => Math.random() - 0.5);
      setGridItems(shuffled);
    }
  }, [isLowEnergy]);

  const handleTileClick = (id: number) => {
    sounds.playSuccess();
    const item = gridItems.find(g => g.id === id);
    if (!item || item.matched || item.flipped || selectedIds.length >= 2) return;

    // Flip the tile
    const nextGrid = gridItems.map(g => g.id === id ? { ...g, flipped: true } : g);
    setGridItems(nextGrid);

    const nextSelected = [...selectedIds, id];
    setSelectedIds(nextSelected);

    if (nextSelected.length === 2) {
      const first = gridItems.find(g => g.id === nextSelected[0]);
      const second = gridItems.find(g => g.id === nextSelected[1]);

      if (first && second && first.symbol === second.symbol) {
        // MATCH
        setTimeout(() => {
          sounds.playSuccess();
          setGridItems(prev => prev.map(g => g.symbol === first.symbol ? { ...g, matched: true, flipped: false } : g));
          setSelectedIds([]);
          setCalmScore(s => {
            const next = s + 25;
            if (next >= 100) {
              sounds.playLevelUp();
            }
            return next;
          });
        }, 300);
      } else {
        // MISMATCH - Flip back
        setTimeout(() => {
          sounds.playFailure();
          setGridItems(prev => prev.map(g => g.id === nextSelected[0] || g.id === nextSelected[1] ? { ...g, flipped: false } : g));
          setSelectedIds([]);
        }, 1000);
      }
    }
  };


  // --- HIGH ENERGY GAME: Speed Logic Surge ---
  const [secondsLeft, setSecondsLeft] = useState(25);
  const [logicScore, setLogicScore] = useState(0);
  const [logicMultiplier, setLogicMultiplier] = useState(1);
  const [logicStreak, setLogicStreak] = useState(0);

  // Generate logic questions
  const initialQuestions = [
    { text: '5 + 3 > 7', answer: true },
    { text: '(True && False) || True', answer: true },
    { text: '12 - 5 === 8', answer: false },
    { text: 'not (4 <= 2)', answer: true },
    { text: '"apple" === "orange"', answer: false },
    { text: '16 / x = 4 => x = 4', answer: true },
    { text: '7 * 6 === 43', answer: false },
    { text: 'True || False && False', answer: true }
  ];
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);

  useEffect(() => {
    if (!isLowEnergy && secondsLeft > 0) {
      const timer = setInterval(() => {
        setSecondsLeft(s => s - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isLowEnergy, secondsLeft]);

  const handleLogicInput = (userAns: boolean) => {
    const q = initialQuestions[activeQuestionIdx];
    if (userAns === q.answer) {
      sounds.playSuccess();
      const newStreak = logicStreak + 1;
      setLogicStreak(newStreak);
      const newMultiplier = newStreak >= 3 ? 3 : newStreak >= 1 ? 2 : 1;
      setLogicMultiplier(newMultiplier);
      setLogicScore(s => s + (10 * newMultiplier));
    } else {
      sounds.playFailure();
      setLogicStreak(0);
      setLogicMultiplier(1);
    }

    // Move next question
    if (activeQuestionIdx < initialQuestions.length - 1) {
      setActiveQuestionIdx(idx => idx + 1);
    } else {
      // Out of questions - reshuffle index sequence
      setActiveQuestionIdx(0);
    }
  };

  const handleWarmUpCompleteAction = () => {
    sounds.playLevelUp();
    if (isLowEnergy) {
      onWarmUpComplete(calmScore);
    } else {
      onWarmUpComplete(logicScore);
    }
  };

  return (
    <div className="bg-gradient-to-b from-[#0b1329] to-[#050b1b] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6 max-w-lg mx-auto w-full relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-xl rounded-full pointer-events-none"></div>

      {/* Dynamic Game Switcher */}
      {isLowEnergy ? (
        // Gentle Memory Matcher UI
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-[#030812] p-4 rounded-xl border border-white/10">
            <div className="flex items-center space-x-2">
              <BatteryLow className="text-amber-400 w-5 h-5" />
              <div>
                <h4 className="text-sm font-black text-white font-sans">Pattern Match Calm</h4>
                <p className="text-[10px] text-slate-400 font-sans">Calm visual puzzle to restore batteries</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs uppercase text-slate-500 font-mono block">Warm-Up Goals</span>
              <span className="text-sm font-bold text-amber-400 font-mono">{calmScore} / 100 XP</span>
            </div>
          </div>

          <p className="text-xs text-slate-400 font-sans text-center">
            Click on tiles to flip them. Find matching symbols to illuminate your focus grid.
          </p>

          <div className="grid grid-cols-4 gap-3.5 max-w-sm mx-auto p-2">
            {gridItems.map((tile, idx) => (
              <button
                key={idx}
                id={`tile-${idx}`}
                onClick={() => handleTileClick(tile.id)}
                className={`h-20 rounded-xl flex items-center justify-center text-2xl font-bold cursor-pointer border shadow transition-all duration-300 ${
                  tile.matched 
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300 scale-102 cursor-default' 
                    : tile.flipped 
                    ? 'bg-indigo-900/30 border-indigo-500 text-white transform rotate-y-180' 
                    : 'bg-slate-950 border-white/10 text-slate-700 hover:border-indigo-500/50 hover:text-slate-500 shadow-[inset_0_1px_2px_rgba(255,255,255,0.02)]'
                }`}
              >
                {tile.matched || tile.flipped ? tile.symbol : '❓'}
              </button>
            ))}
          </div>

          {/* Progress gauge bar */}
          <div className="space-y-1.5 max-w-sm mx-auto">
            <div className="flex justify-between text-[11px] font-semibold text-slate-400 font-sans">
              <span>Core cognitive response:</span>
              <span>{Math.min(100, Math.floor((calmScore / 100) * 100))}% Focus Calibration</span>
            </div>
            <div className="h-1.5 w-full bg-[#030812] rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 transition-all duration-300"
                style={{ width: `${Math.min(100, (calmScore / 100) * 100)}%` }}
              ></div>
            </div>
          </div>

          {calmScore >= 100 && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="bg-indigo-950/20 border border-indigo-500/30 rounded-xl p-4 text-center space-y-3.5 font-sans"
            >
              <div className="flex justify-center">
                <Smile className="w-8 h-8 text-indigo-400 fill-indigo-950/20" />
              </div>
              <div>
                <h4 className="font-bold text-white text-xs">Mindset Balanced & Recharged!</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed mt-1">
                  You successfully cleared the calm exercise. You have earned <strong>100 XP</strong> and your cognitive baseline is completely restored.
                </p>
              </div>
              <button
                onClick={handleWarmUpCompleteAction}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 px-4 rounded-lg text-xs leading-none transition-all duration-150 uppercase"
              >
                Proceed to Course Curriculum
              </button>
            </motion.div>
          )}

        </div>
      ) : (
        // High Adrenaline Logic Timer Game
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-[#030812] p-4 rounded-xl border border-white/10">
            <div className="flex items-center space-x-2">
              <Zap className="text-indigo-400 w-5 h-5 fill-indigo-950" />
              <div>
                <h4 className="text-sm font-black text-white font-sans">Speed Logic Surge</h4>
                <p className="text-[10px] text-slate-400 font-sans">Fast-paced challenge with multipliers</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-full border border-white/5">
              <Hourglass className="w-3.5 h-3.5 text-indigo-400 animate-spin" />
              <span>{secondsLeft}s left</span>
            </div>
          </div>

          {secondsLeft > 0 ? (
            <div className="space-y-6">
              {/* Active question panel */}
              <div className="bg-[#030812] rounded-2xl p-6 text-center border border-white/10 relative overflow-hidden min-h-[120px] flex flex-col justify-center">
                {/* Score Indicator Overlay */}
                <div className="absolute top-2.5 right-3.5 flex items-center space-x-1">
                  <Flame className={`w-4.5 h-4.5 ${logicStreak >= 3 ? 'text-rose-500 animate-bounce' : 'text-slate-600'}`} />
                  <span className="text-xs font-mono font-bold text-slate-400">{logicStreak >= 3 ? 'STREAK COMBO' : 'STREAK'} {logicStreak}</span>
                </div>

                <div className="absolute top-3 left-3 flex items-center space-x-1 text-[10px] font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded">
                  <span>{logicMultiplier}x Gain multiplier</span>
                </div>

                <span className="text-lg font-mono font-bold text-white tracking-wide">
                  {initialQuestions[activeQuestionIdx].text}
                </span>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-2">Evaluate quickly!</p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleLogicInput(true)}
                  className="bg-indigo-950/20 hover:bg-indigo-900/30 border border-indigo-500/40 text-indigo-400 font-black py-4 rounded-xl text-sm transition tracking-wider uppercase font-mono cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Check className="w-4 h-4" /> True
                </button>
                <button
                  onClick={() => handleLogicInput(false)}
                  className="bg-rose-950/20 hover:bg-rose-900/30 border border-rose-500/40 text-rose-400 font-black py-4 rounded-xl text-sm transition tracking-wider uppercase font-mono cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <X className="w-4 h-4" /> False
                </button>
              </div>

              <div className="text-center">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Current Score accumulated</span>
                <span className="text-2xl font-mono block font-bold text-indigo-400 mt-0.5">{logicScore} XP</span>
              </div>
            </div>
          ) : (
            // Logic Surge finished
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="bg-gradient-to-b from-indigo-950/20 to-slate-950/40 border border-white/10 rounded-2xl p-5 text-center space-y-4 font-sans"
            >
              <div className="flex justify-center">
                <Brain className="w-10 h-10 text-indigo-400" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">WARMUP SUCCESSFUL!</span>
                <h5 className="font-bold text-white text-md mt-1">High-Speed Logic Cleared</h5>
                <p className="text-xs text-slate-400 leading-relaxed mt-2 p-2 bg-[#020617] rounded-lg">
                  You conquered the Speed Logic trial inside the timeline! Total reward score: <strong className="text-indigo-400 font-mono text-sm">{logicScore} XP</strong> boosted by your multipliers.
                </p>
              </div>
              <button
                onClick={handleWarmUpCompleteAction}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-black py-3 px-6 rounded-xl text-xs uppercase tracking-widest leading-none transition duration-150 flex items-center justify-center mx-auto space-x-1.5 cursor-pointer shadow-[0_4px_12px_rgba(99,102,241,0.3)]"
              >
                <span>Synchronize Progress & Go</span>
              </button>
            </motion.div>
          )}

        </div>
      )}

    </div>
  );
}
