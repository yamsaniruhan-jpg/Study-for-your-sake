/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { CourseDomain, UserMood } from '../types';
import { 
  Flame, 
  Sparkles, 
  HelpCircle, 
  ChevronRight, 
  Code, 
  Compass, 
  Grid3X3, 
  Smile, 
  Frown, 
  RefreshCw,
  Award,
  BookOpen,
  ArrowLeft,
  LifeBuoy
} from 'lucide-react';
import { sounds } from '../utils/sound';

interface Props {
  mood: UserMood;
  globalXp: number;
  addXp: (amount: number) => void;
  streakCount: number;
  onBackToHub: () => void;
}

export default function SocraticConsole({ mood, globalXp, addXp, streakCount, onBackToHub }: Props) {
  const [selectedDomain, setSelectedDomain] = useState<CourseDomain>(CourseDomain.COMPUTER_SCIENCE);
  const [sessionStep, setSessionStep] = useState<number>(0);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [attempts, setAttempts] = useState<number>(0);
  const [scaffoldingActive, setScaffoldingActive] = useState<boolean>(false);
  const [hasClaimedChest, setHasClaimedChest] = useState<boolean>(false);

  // Synthesize level based on total XP
  const calculatedLevel = Math.floor(globalXp / 150) + 1;
  const xpInCurrentLevel = globalXp % 150;

  // --- PYTHON REORDER PUZZLE STATE ---
  const initialPythonBlocks = [
    { text: 'def fib(n):', orderId: 0 },
    { text: '  if n <= 1:', orderId: 1 },
    { text: '    return n', orderId: 2 },
    { text: '  return fib(n-1) + fib(n-2)', orderId: 3 }
  ];
  const [shuffledCodeList, setShuffledCodeList] = useState<typeof initialPythonBlocks>([]);
  const [assignedCodeSlots, setAssignedCodeSlots] = useState<typeof initialPythonBlocks>([]);
  const [fibInputVal, setFibInputVal] = useState<string>('');

  useEffect(() => {
    // Scaffold shuffle Python code blocks
    const scrambled = [...initialPythonBlocks].sort(() => Math.random() - 0.5);
    setShuffledCodeList(scrambled);
    setAssignedCodeSlots([]);
    setIsCorrect(null);
    setAttempts(0);
    setScaffoldingActive(false);
  }, [selectedDomain]);

  const handleBlockSelection = (block: typeof initialPythonBlocks[0]) => {
    // If block is already in slots, remove it
    if (assignedCodeSlots.some(b => b.orderId === block.orderId)) {
      sounds.playFailure();
      setAssignedCodeSlots(prev => prev.filter(b => b.orderId !== block.orderId));
      setShuffledCodeList(prev => [...prev, block]);
    } else {
      sounds.playSuccess();
      setAssignedCodeSlots(prev => [...prev, block]);
      setShuffledCodeList(prev => prev.filter(b => b.orderId !== block.orderId));
    }
  };

  const evaluateCodeAssembly = () => {
    const isSuccess = assignedCodeSlots.length === 4 && assignedCodeSlots.every((b, idx) => b.orderId === idx);
    if (isSuccess) {
      sounds.playSuccess();
      setIsCorrect(true);
      addXp(30);
    } else {
      sounds.playFailure();
      setIsCorrect(false);
      setAttempts(a => a + 1);
      if (attempts >= 0) {
        // Trigger Socratic Scaffolding immediately
        setScaffoldingActive(true);
      }
    }
  };

  const evaluateFibScaffoldAnswer = () => {
    if (fibInputVal.trim() === '1') {
      sounds.playSuccess();
      setIsCorrect(true);
      setScaffoldingActive(false);
      addXp(15);
    } else {
      sounds.playFailure();
      setIsCorrect(false);
    }
  };


  // --- CALCULUS DERIVATIVE INFINITE SLIDER STATE ---
  const [sliderXVal, setSliderXVal] = useState<number>(0.5); // x from -1 to 5
  // Function: f(x) = x^2 - 4x + 3
  // Derivative: f'(x) = 2x - 4. 
  // Let slope m = 2x - 4. We want user to find x where m = 0 => x = 2
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [slopeScaffoldChoice, setSlopeScaffoldChoice] = useState<string | null>(null);

  useEffect(() => {
    if (selectedDomain === CourseDomain.STEM_MATH) {
      drawCalculusCurve();
    }
  }, [selectedDomain, sliderXVal]);

  const drawCalculusCurve = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Grid Coordinates
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    // vertical grid lines
    for (let x = 30; x < canvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    // horizontal grid lines
    for (let y = 30; y < canvas.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Draw coordinate axes
    const originY = 130;  // axis center point
    const originX = 140;

    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    // X Axis
    ctx.beginPath();
    ctx.moveTo(10, originY);
    ctx.lineTo(canvas.width - 10, originY);
    ctx.stroke();
    // Y Axis
    ctx.beginPath();
    ctx.moveTo(originX, 10);
    ctx.lineTo(originX, canvas.height - 10);
    ctx.stroke();

    // Map mathematical coordinates to canvas points
    const toCanvasX = (mx: number) => originX + mx * 40;
    const toCanvasY = (my: number) => originY - my * 25;

    // Draw function f(x) = x^2 - 4x + 3
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    let first = true;
    for (let mx = -1.5; mx <= 5.5; mx += 0.1) {
      const my = mx * mx - 4 * mx + 3;
      const cx = toCanvasX(mx);
      const cy = toCanvasY(my);
      if (first) {
        ctx.moveTo(cx, cy);
        first = false;
      } else {
        ctx.lineTo(cx, cy);
      }
    }
    ctx.stroke();

    // Render Tangent Slope Line on user chosen Point
    const currentX = Number(sliderXVal);
    const currentY = currentX * currentX - 4 * currentX + 3;
    const currentSlope = 2 * currentX - 4; // derivative limit equation

    const tX1 = currentX - 1.5;
    const tY1 = currentY - 1.5 * currentSlope;
    const tX2 = currentX + 1.5;
    const tY2 = currentY + 1.5 * currentSlope;

    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]); // Dashed line trace
    ctx.beginPath();
    ctx.moveTo(toCanvasX(tX1), toCanvasY(tY1));
    ctx.lineTo(toCanvasX(tX2), toCanvasY(tY2));
    ctx.stroke();
    ctx.setLineDash([]); // Reset dash

    // Draw active anchor dot
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(toCanvasX(currentX), toCanvasY(currentY), 6, 0, Math.PI * 2);
    ctx.fill();

    // Display Text parameters directly on canvas
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '10px monospace';
    ctx.fillText(`Active X: ${currentX.toFixed(2)}`, 15, 25);
    ctx.fillText(`Slope f'(x): ${currentSlope.toFixed(2)}`, 15, 38);
    ctx.fillText('Goal f\'(x)=0 (Flat)', 15, 51);
  };

  const evaluateTangentCheck = () => {
    const currentSlope = 2 * Number(sliderXVal) - 4;
    // Allow small margin of error for sliders
    if (Math.abs(currentSlope) < 0.12) {
      sounds.playSuccess();
      setIsCorrect(true);
      addXp(35);
    } else {
      sounds.playFailure();
      setIsCorrect(false);
      setAttempts(a => a + 1);
      if (attempts >= 0) {
        setScaffoldingActive(true);
      }
    }
  };

  const evaluateCalculusScaffold = (choice: string) => {
    // Slope is negative when x < 2.
    if (choice === 'negative') {
      sounds.playSuccess();
      setIsCorrect(true);
      setScaffoldingActive(false);
      addXp(20);
    } else {
      sounds.playFailure();
      setIsCorrect(false);
    }
  };


  // --- CHESS LOGICAL TACTICAL PUZZLE ---
  // Simple checkmate grid representing White Knight d6 checkmate
  const [boardSelection, setBoardSelection] = useState<{ r: number, c: number } | null>(null);
  const [chessScaffoldValue, setChessScaffoldValue] = useState<string>('');

  const evaluationMove = (r: number, c: number) => {
    // Winning square checkmate is row index 2, col index 3 (d6 grid coordinate)
    if (r === 2 && c === 3) {
      sounds.playSuccess();
      setIsCorrect(true);
      addXp(40);
    } else {
      sounds.playFailure();
      setIsCorrect(false);
      setAttempts(a => a + 1);
      if (attempts >= 0) {
        setScaffoldingActive(true);
      }
    }
  };


  return (
    <div className="space-y-6">
      
      {/* GLOBAL HABIT MECHANICS & GAMIFICATION HUD */}
      <div className="bg-gradient-to-b from-[#0b1329]/80 to-[#050b1b]/80 border border-white/10 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-xl rounded-full pointer-events-none"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 font-sans">
          
          {/* XP progress bars */}
          <div className="flex-1 space-y-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1.5">
                <Award className="w-5 h-5 text-indigo-400" />
                <span className="text-xs font-black text-slate-200 uppercase tracking-wider">Tier Level: Student Level {calculatedLevel}</span>
              </div>
              <span className="text-xs font-mono font-semibold text-slate-400">{xpInCurrentLevel} / 150 XP for Next Level</span>
            </div>
            <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 transition-all duration-500 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.5)]"
                style={{ width: `${(xpInCurrentLevel / 150) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Streaks & Chest Tracker */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1.5 bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-xl">
              <Flame className="w-5 h-5 text-indigo-400 fill-indigo-950/20 animate-pulse" />
              <div>
                <span className="text-[10px] text-indigo-400 uppercase font-mono block leading-none font-black">Streaks</span>
                <span className="text-xs font-bold text-white font-sans">{streakCount} Day Consecutive</span>
              </div>
            </div>

            {/* Daily Chest reward clicker */}
            <button
              onClick={() => {
                if (!hasClaimedChest) {
                  sounds.playLevelUp();
                  addXp(50);
                  setHasClaimedChest(true);
                }
              }}
              disabled={hasClaimedChest}
              className={`px-3.5 py-2.5 rounded-xl border flex items-center space-x-1 text-xs font-bold transition cursor-pointer ${
                hasClaimedChest 
                  ? 'bg-slate-900/40 border-white/5 text-slate-500 cursor-default' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-950/40 animate-bounce'
              }`}
            >
              <span>{hasClaimedChest ? '🎁 Claimed!' : '🎁 Streak Chest (+50 XP)'}</span>
            </button>
          </div>

        </div>

        {/* 7-Day Habit Map Grid */}
        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Weekly consistency tracker:</span>
          <div className="flex space-x-1.5">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
              const isActive = idx < streakCount;
              return (
                <div key={idx} className="flex flex-col items-center">
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold border transition ${
                    isActive 
                      ? 'bg-indigo-505/20 border-indigo-500/60 text-indigo-400 font-extrabold shadow-[0_0_8px_rgba(99,102,241,0.2)]' 
                      : 'bg-[#030812] border-white/5 text-slate-600'
                  }`}>
                    {isActive ? '✓' : idx + 1}
                  </div>
                  <span className="text-[8px] text-slate-500 font-mono mt-1">{day}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* CURRICULUM SELECTION ROW */}
      <div className="bg-slate-950/60 border border-white/10 rounded-xl p-2 flex gap-2 overflow-x-auto">
        <button
          onClick={() => setSelectedDomain(CourseDomain.COMPUTER_SCIENCE)}
          className={`flex-1 min-w-[125px] p-2.5 rounded-lg text-xs font-bold font-sans transition flex items-center justify-center space-x-1.5 text-center cursor-pointer border ${
            selectedDomain === CourseDomain.COMPUTER_SCIENCE 
              ? 'bg-indigo-600 text-white font-black border-b-2 border-indigo-800 shadow-[0_3px_10px_rgba(99,102,241,0.4)]' 
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Code className="w-4 h-4 text-indigo-300" />
          <span>Computer Science</span>
        </button>

        <button
          onClick={() => setSelectedDomain(CourseDomain.STEM_MATH)}
          className={`flex-1 min-w-[125px] p-2.5 rounded-lg text-xs font-bold font-sans transition flex items-center justify-center space-x-1.5 text-center cursor-pointer border ${
            selectedDomain === CourseDomain.STEM_MATH 
              ? 'bg-indigo-600 text-white font-black border-b-2 border-indigo-800 shadow-[0_3px_10px_rgba(99,102,241,0.4)]' 
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Compass className="w-4 h-4 text-indigo-300" />
          <span>STEM Math</span>
        </button>

        <button
          onClick={() => setSelectedDomain(CourseDomain.CHESS_TACK)}
          className={`flex-1 min-w-[125px] p-2.5 rounded-lg text-xs font-bold font-sans transition flex items-center justify-center space-x-1.5 text-center cursor-pointer border ${
            selectedDomain === CourseDomain.CHESS_TACK 
              ? 'bg-indigo-600 text-white font-black border-b-2 border-indigo-800 shadow-[0_3px_10px_rgba(99,102,241,0.4)]' 
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5'
          }`}
        >
          <Grid3X3 className="w-4 h-4 text-indigo-300" />
          <span>Strategic Chess</span>
        </button>
      </div>

      {/* TUTOR PANEL WORKSPACE */}
      <div className="bg-[#050b1b]/80 border border-white/10 rounded-2xl overflow-hidden flex flex-col md:flex-row h-[550px] shadow-2xl backdrop-blur-md">
        
        {/* Left Side: Socratic Assistant Prompt */}
        <div className="w-full md:w-2/5 border-b md:border-b-0 md:border-r border-white/10 bg-slate-950/40 p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-500/5 blur-xl rounded-full pointer-events-none"></div>
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-indigo-400 fill-indigo-950/30" />
              <span className="text-xs font-black text-white uppercase tracking-widest font-sans">Aethel Socratic AI</span>
            </div>

            {/* Bite-sized conversational tutorial */}
            <div className="space-y-3.5">
              {selectedDomain === CourseDomain.COMPUTER_SCIENCE && (
                <>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    Recursion occurs when a function maps into its own definition. To prevent crash stack overflows, we specify a <strong className="text-indigo-300">base terminating limit</strong>.
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    Construct the recursive Fibonacci sequence below by assembling the active logical lines blocks in order.
                  </p>
                </>
              )}

              {selectedDomain === CourseDomain.STEM_MATH && (
                <>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    The derivative $f'(x)$ specifies the precise instantaneous slope of the function curve tangent line at coordinate $x$.
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans mt-1">
                    Visual calculus lets us identify tangents directly on areolas. Use the interactive coordinate slider to shift $x$ until the red derivative tangent line lies perfectly flat (slope $0$).
                  </p>
                </>
              )}

              {selectedDomain === CourseDomain.CHESS_TACK && (
                <>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    Tactical forks threaten multiple target nodes concurrently. Look at the chessboard: the White Knight on f3 can execute a crushing tactical move.
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans mt-1">
                    Click the pieces and trigger the correct grid coordinate block (d6) to execute this checkmate vector.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Socratic Scaffolding Block (Drawn on mistakes) */}
          <div className="pt-4 border-t border-white/5">
            {scaffoldingActive ? (
              <div className="bg-indigo-950/20 border border-indigo-500/30 p-3.5 rounded-xl space-y-2 animate-fade-in font-sans relative">
                <div className="flex items-center space-x-1.5 text-indigo-400">
                  <LifeBuoy className="w-4.5 h-4.5 text-indigo-400 animate-spin" />
                  <span className="text-xs font-black uppercase tracking-widest">Scaffolding Active</span>
                </div>
                
                {selectedDomain === CourseDomain.COMPUTER_SCIENCE && (
                  <div className="space-y-3">
                    <p className="text-[10.5px] text-slate-300 leading-relaxed">
                      Let's break this down into a simpler micro-step. Let's calculate: what is the output value of the base case of <code className="text-cyan-300">fib(1)</code> if <code className="text-cyan-300">n &lt;= 1</code> returns <code className="text-cyan-300">n</code>?
                    </p>
                    <div className="flex items-center gap-1.5">
                      <input 
                        type="text" 
                        placeholder="Answer"
                        value={fibInputVal} 
                        onChange={(e) => setFibInputVal(e.target.value)}
                        className="w-16 bg-slate-950 border border-slate-800 p-1 rounded font-mono text-center text-xs text-white"
                      />
                      <button 
                        onClick={evaluateFibScaffoldAnswer}
                        className="bg-cyan-800/60 text-cyan-200 px-2 py-1 text-[10px] rounded hover:bg-cyan-700 transition"
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                )}

                {selectedDomain === CourseDomain.STEM_MATH && (
                  <div className="space-y-3">
                    <p className="text-[10.5px] text-slate-300 leading-relaxed">
                      Let's scaffold: if $x = 1.0$ is less than the goal inflection point, is the red tangent slope positive or negative?
                    </p>
                    <div className="flex gap-1.5">
                      <button 
                        onClick={() => evaluateCalculusScaffold('positive')}
                        className="bg-cyan-800/30 border border-cyan-800/50 px-2.5 py-1 text-[10px] rounded text-cyan-200"
                      >
                        Positive
                      </button>
                      <button 
                        onClick={() => evaluateCalculusScaffold('negative')}
                        className="bg-cyan-800/30 border border-cyan-800/50 px-2.5 py-1 text-[10px] rounded text-cyan-200"
                      >
                        Negative
                      </button>
                    </div>
                  </div>
                )}

                {selectedDomain === CourseDomain.CHESS_TACK && (
                  <div className="space-y-3">
                    <p className="text-[10.5px] text-slate-300 leading-relaxed">
                       बैकट्रैकिंग! Let's scaffold of knight movements. Identify which chess coordinate is a knight checkmate block:
                    </p>
                    <div className="flex gap-1.5">
                      <button 
                        onClick={() => { sounds.playSuccess(); setIsCorrect(true); setScaffoldingActive(false); addXp(15); }}
                        className="bg-cyan-800/30 border border-cyan-800/50 px-2 py-1 text-[10px] rounded text-cyan-200"
                      >
                        d6 Square (fork)
                      </button>
                      <button 
                        onClick={() => { sounds.playFailure(); setIsCorrect(false); }}
                        className="bg-cyan-800/30 border border-cyan-800/50 px-2 py-1 text-[10px] rounded text-cyan-200"
                      >
                        f7 Square
                      </button>
                    </div>
                  </div>
                )}

              </div>
            ) : (
              <div className="text-[10.5px] text-slate-500 font-mono flex items-center gap-1 leading-normal font-sans">
                <HelpCircle className="w-4 h-4 text-slate-600" />
                <span>Need help? Socratic Scaffolding triggers automatically on an error step.</span>
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Visual Tactile Game Widgets */}
        <div className="flex-1 p-5 overflow-y-auto flex flex-col justify-between bg-slate-950/20">
          
          <div className="space-y-4">
            <span className="text-[10px] bg-slate-950 font-mono text-indigo-400 border border-white/5 px-2.5 py-1 rounded inline-block font-sans uppercase tracking-widest shadow-[0_0_10px_rgba(99,102,241,0.05)]">
              Interactive Viewport:
            </span>

            {/* WIDGET 1: Computer Science Core Python Blocks Assembler */}
            {selectedDomain === CourseDomain.COMPUTER_SCIENCE && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider font-sans">1. Assemble Code Nodes (Click blocks to reorder):</span>
                  
                  {/* Target slots list */}
                  <div className="bg-[#030812] rounded-xl p-3 border border-white/10 min-h-[140px] space-y-1.5 font-sans shadow-[inset_0_1px_2px_rgba(255,255,255,0.03)]">
                    {assignedCodeSlots.length === 0 ? (
                      <span className="text-[11px] text-slate-500 italic block text-center pt-10 font-sans">Select blocks from the segments below...</span>
                    ) : (
                      assignedCodeSlots.map((b, idx) => (
                        <div 
                          key={idx} 
                          onClick={() => handleBlockSelection(b)}
                          className="bg-[#0b1329] hover:bg-[#0e1933] p-2.5 rounded-lg text-xs font-mono text-indigo-300 border border-white/10 cursor-pointer flex justify-between items-center animate-fade-in"
                        >
                          <span>{b.text}</span>
                          <span className="text-[9px] text-indigo-400 font-mono uppercase bg-slate-950 px-2 py-0.5 rounded border border-white/5">Line {idx + 1}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Scrambled Choices tiles */}
                {shuffledCodeList.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-[10px] text-slate-500 font-mono block">Scrambled segments:</span>
                    <div className="flex flex-wrap gap-2">
                      {shuffledCodeList.map((block, idx) => (
                        <button
                          key={idx}
                          id={`code-${idx}`}
                          onClick={() => handleBlockSelection(block)}
                          className="bg-[#030812] hover:bg-[#0b1329] border border-white/10 hover:border-indigo-500 px-3.5 py-2 rounded-lg text-xs font-mono text-slate-300 transition cursor-pointer"
                        >
                          {block.text}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action assessment */}
                <div className="flex gap-2.5 pt-2">
                  <button
                    onClick={evaluateCodeAssembly}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-black py-3.5 rounded-xl text-xs tracking-widest uppercase border-b-2 border-indigo-800 shadow-[0_4px_12px_rgba(99,102,241,0.3)] hover:shadow-[0_4px_20px_rgba(99,102,241,0.5)] cursor-pointer transition-all"
                  >
                    Assess compiler matching
                  </button>
                  <button
                    onClick={() => {
                      sounds.playSuccess();
                      setAssignedCodeSlots([]);
                      setShuffledCodeList([...initialPythonBlocks].sort(() => Math.random() - 0.5));
                      setIsCorrect(null);
                    }}
                    className="p-3 bg-slate-950 border border-white/10 text-slate-400 hover:text-white rounded-xl cursor-pointer"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* WIDGET 2: STEM Calculus Tangent Graph */}
            {selectedDomain === CourseDomain.STEM_MATH && (
              <div className="space-y-4">
                <div className="bg-[#030812] rounded-2xl p-3.5 border border-white/10 flex justify-center shadow-inner">
                  <canvas 
                    ref={canvasRef} 
                    width="280" 
                    height="200" 
                    className="bg-slate-950 border border-white/5 rounded-lg"
                  ></canvas>
                </div>

                {/* Interactive Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>Variable Coordinate (x):</span>
                    <span className="text-indigo-400 font-extrabold">{Number(sliderXVal).toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="-1"
                    max="5"
                    step="0.05"
                    value={sliderXVal}
                    onChange={(e) => setSliderXVal(Number(e.target.value))}
                    className="w-full h-2.5 bg-[#030812] rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                  <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                    <span>x = -1.0</span>
                    <span>x = 2.0 (Goal Inflection)</span>
                    <span>x = 5.0</span>
                  </div>
                </div>

                <button
                  onClick={evaluateTangentCheck}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-3.5 rounded-xl text-xs tracking-widest uppercase border-b-2 border-indigo-800 shadow-[0_4px_12px_rgba(99,102,241,0.3)] hover:shadow-[0_4px_20px_rgba(99,102,241,0.5)] cursor-pointer transition-all"
                >
                  Evaluate Tangent inflection Limit
                </button>
              </div>
            )}

            {/* WIDGET 3: Chess Tactical coordinate forks */}
            {selectedDomain === CourseDomain.CHESS_TACK && (
              <div className="space-y-4 flex flex-col items-center">
                
                {/* 8x8 Board UI representation */}
                <div className="bg-[#030812] border border-white/10 rounded-xl p-2.5 max-w-[270px] w-full shadow-2xl">
                  <div className="grid grid-cols-8 gap-0.5">
                    {Array.from({ length: 8 }).map((_, rowIdx) => {
                      return Array.from({ length: 8 }).map((_, colIdx) => {
                        const isWhiteCol = (rowIdx + colIdx) % 2 === 0;
                        const isSelected = boardSelection?.r === rowIdx && boardSelection?.c === colIdx;
                        
                        // Render coordinates piece overlays
                        let piece = '';
                        // King on e8 (row 0, col 4)
                        if (rowIdx === 0 && colIdx === 4) piece = '♚';
                        // Rook on h8 (row 0, col 7)
                        if (rowIdx === 0 && colIdx === 7) piece = '♜';
                        // White Knight active f3 (row 5, col 5)
                        if (rowIdx === 5 && colIdx === 5) piece = '♘';
                        // Target correct target square d6 Checkmate Fork (row 2, col 3)
                        const isTargetSquare = rowIdx === 2 && colIdx === 3;

                        return (
                          <div
                            key={`${rowIdx}-${colIdx}`}
                            onClick={() => {
                              sounds.playSuccess();
                              setBoardSelection({ r: rowIdx, c: colIdx });
                              evaluationMove(rowIdx, colIdx);
                            }}
                            className={`h-7 w-7 rounded-sm flex items-center justify-center font-bold text-lg select-none cursor-pointer transition ${
                              isSelected 
                                ? 'bg-indigo-500 border border-white text-white shadow-[0_0_10px_rgba(99,102,241,0.5)]' 
                                : isTargetSquare && isSelected
                                ? 'bg-emerald-500 text-slate-950'
                                : isWhiteCol 
                                ? 'bg-[#eeeed2] text-slate-700' 
                                : 'bg-[#769656] text-white'
                            }`}
                          >
                            {piece}
                          </div>
                        );
                      });
                    })}
                  </div>
                </div>

                <div className="text-center font-sans space-y-1">
                  <span className="text-xs font-bold text-slate-200 block">Click the target fork coordinates!</span>
                  <p className="text-[10px] text-slate-400 leading-normal max-w-xs mx-auto">
                    The active White Knight on <code className="text-indigo-400">f3</code> seeks to fork the Black King and Rook. Select the appropriate square tile (d6 coordinate) to claim victory.
                  </p>
                </div>
              </div>
            )}

          </div>

          {/* ACTIVE ATTEMPTS RESPONSE BLOCK */}
          <div className="pt-4 border-t border-white/5">
            {isCorrect !== null && (
              <div className={`p-4 rounded-xl border flex items-center justify-between font-sans ${
                isCorrect 
                  ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                  : 'bg-rose-950/20 border-rose-500/30 text-rose-300'
              }`}>
                <div className="flex items-center space-x-2.5">
                  {isCorrect ? (
                    <>
                      <Smile className="w-6 h-6 text-emerald-400" />
                      <div>
                        <span className="text-xs font-black block">Splendid work! (+35 XP Rewards)</span>
                        <p className="text-[11px] text-slate-400 leading-none mt-0.5">Socratic answer compilations verified successfully.</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <Frown className="w-6 h-6 text-rose-450" />
                      <div>
                        <span className="text-xs font-black block">Incorrect alignment step!</span>
                        <p className="text-[11px] text-slate-400 leading-none mt-0.5">Scaffolding assistant engaged on the left block.</p>
                      </div>
                    </>
                  )}
                </div>
                
                {isCorrect && (
                  <button
                    onClick={() => {
                      sounds.playSuccess();
                      setIsCorrect(null);
                    }}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-black px-4.5 py-2.5 rounded-xl text-[11px] uppercase cursor-pointer border-b-2 border-indigo-800 shadow-md"
                  >
                    CONTINUE
                  </button>
                )}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
