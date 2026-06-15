/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserMood } from '../types';
import { 
  Zap, 
  BatteryLow, 
  Battery, 
  BrainCircuit, 
  Info,
  Sliders, 
  Activity 
} from 'lucide-react';
import { sounds } from '../utils/sound';

interface Props {
  onSelectMood: (mood: UserMood) => void;
}

export default function MoodAssessment({ onSelectMood }: Props) {
  const [energyLevel, setEnergyLevel] = useState<number>(50); // 0 to 100

  // Derive mood state from level
  let currentMood = UserMood.STRESSED;
  let moodDisplay = "Stressed/Decompressed";
  let moodDescription = "Exhausted after a heavy work stream. Needs a highly tactile, low-friction visual game to rebuild focus.";
  let bgGradient = "from-rose-950/20 to-orange-950/20";
  let glowColor = "border-rose-900/40 text-rose-400";
  let batteryIcon = <BatteryLow className="w-8 h-8 text-rose-400" />;

  if (energyLevel > 25 && energyLevel <= 55) {
    currentMood = UserMood.TIRED;
    moodDisplay = "Calm / Low Energy";
    moodDescription = "Alert but low mental batteries. Let's start with a gentle pattern matching sequence to build confidence.";
    bgGradient = "from-amber-950/20 to-[#020617]";
    glowColor = "border-amber-500/30 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.2)]";
    batteryIcon = <Battery className="w-8 h-8 text-amber-400" />;
  } else if (energyLevel > 55 && energyLevel <= 80) {
    currentMood = UserMood.ENERGETIC;
    moodDisplay = "Energized & Curious";
    moodDescription = "Batteries full. Perfect state to tackle recursive code exercises and strategic chess fork scenarios.";
    bgGradient = "from-indigo-950/20 to-[#020617]";
    glowColor = "border-indigo-500/30 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.25)]";
    batteryIcon = <BrainCircuit className="w-8 h-8 text-indigo-400" />;
  } else if (energyLevel > 80) {
    currentMood = UserMood.LASER_FOCUSED;
    moodDisplay = "Laser-Focused / Peak Mental State";
    moodDescription = "High adrenaline focus. Ready to run a high-speed Boolean speed test with consecutive multipliers!";
    bgGradient = "from-emerald-950/20 to-[#020617]";
    glowColor = "border-emerald-500/30 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]";
    batteryIcon = <Zap className="w-8 h-8 text-emerald-400" />;
  }

  const handleConfirmState = () => {
    sounds.playSuccess();
    onSelectMood(currentMood);
  };

  return (
    <div className={`border border-white/10 rounded-2xl p-6 shadow-2xl transition-all duration-500 bg-gradient-to-b ${bgGradient} overflow-hidden flex flex-col justify-between max-w-lg mx-auto w-full space-y-6 min-h-[440px] relative`}>
      <div className="absolute top-[-30px] right-[-30px] w-48 h-48 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none"></div>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400 font-mono flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-indigo-400 animate-pulse" /> COGNITIVE INTAKE LOOP
          </span>
          <h3 className="text-xl font-black text-white tracking-tight font-sans">How is your mental battery?</h3>
        </div>
        <div className={`p-2.5 rounded-xl border bg-slate-950/80 ${glowColor} transition-all duration-300 transform scale-110`}>
          {batteryIcon}
        </div>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed font-sans">
        Instead of static rigid curriculum paths, they adapt on-the-fly. We evaluate your current cognitive level to customize the subsequent interactive warm-ups.
      </p>

      {/* Elegant Visual Slide Control */}
      <div className="space-y-4 bg-slate-950/60 p-5 rounded-2xl border border-white/15">
        <div className="flex justify-between items-center">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center gap-1.5 font-sans">
            <Sliders className="w-3.5 h-3.5 text-slate-400" /> Mindsets Level Indicator:
          </span>
          <span className="text-xs font-mono font-bold text-white">{energyLevel}% Battery</span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={energyLevel}
          onChange={(e) => {
            setEnergyLevel(Number(e.target.value));
          }}
          className="w-full h-2.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-indigo-500"
        />

        <div className="pt-2 text-center">
          <span className="text-sm font-black text-white font-sans block">{moodDisplay}</span>
          <p className="text-[11px] text-slate-400 leading-relaxed font-sans mt-1.5">
            {moodDescription}
          </p>
        </div>
      </div>

      {/* Dynamic Action Trigger */}
      <div className="space-y-3.5">
        <button
          onClick={handleConfirmState}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-3.5 px-4 rounded-xl text-xs uppercase tracking-widest transition-all duration-200 border-b-2 border-indigo-800 shadow-[0_4px_15px_rgba(99,102,241,0.3)] hover:shadow-[0_4px_22px_rgba(99,102,241,0.55)] flex items-center justify-center space-x-1.5 cursor-pointer"
        >
          <span>Establish Customized Warm-Up</span>
          <Zap className="w-4 h-4 ml-1 fill-current text-indigo-200" />
        </button>

        <div className="flex gap-2.5 bg-slate-950/40 p-3 rounded-lg border border-white/5 items-start">
          <Info className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
          <p className="text-[10px] text-slate-500 leading-normal font-sans">
            <strong>ADAPTIVE SPEC:</strong> Low Energy moods set the scaffolding system to level 1 for maximum encouragement. Sharp energy levels start math challenges with a 3x multiplier activated.
          </p>
        </div>
      </div>

    </div>
  );
}
