/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppStage, UserMood, UserSession } from './types';
import OnboardingSimulator from './components/OnboardingSimulator';
import MoodAssessment from './components/MoodAssessment';
import WarmUps from './components/WarmUps';
import SocraticConsole from './components/SocraticConsole';
import InteractiveBlueprintDoc from './components/InteractiveBlueprintDoc';
import Leaderboard from './components/Leaderboard';
import { sounds } from './utils/sound';
import { 
  Compass, 
  MapPin, 
  FileText, 
  CheckCircle, 
  Sparkles, 
  User, 
  LogOut,
  Flame,
  ArrowLeft,
  Tv,
  HelpCircle,
  Code,
  ChevronRight
} from 'lucide-react';

export default function App() {
  // Global App States
  const [activeWorkspace, setActiveWorkspace] = useState<'playground' | 'blueprint'>('playground');
  const [currentStage, setCurrentStage] = useState<AppStage>(AppStage.AUTHENTICATION);
  const [userSession, setUserSession] = useState<UserSession>({
    email: null,
    name: null,
    isAuthenticated: false,
    avatarUrl: null
  });
  const [selectedMood, setSelectedMood] = useState<UserMood>(UserMood.TIRED);
  const [globalXp, setGlobalXp] = useState<number>(() => {
    const saved = localStorage.getItem('logic_io_global_xp');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [streakCount, setStreakCount] = useState<number>(3); // Mocking a 3-day active streak initial baseline

  useEffect(() => {
    localStorage.setItem('logic_io_global_xp', globalXp.toString());
  }, [globalXp]);

  const handleLogin = (session: UserSession) => {
    setUserSession(session);
    setStreakCount(c => c + 1); // Increment streak upon login tracking
    setCurrentStage(AppStage.MOOD_INTAKE);
  };

  const handleMoodSelection = (mood: UserMood) => {
    setSelectedMood(mood);
    setCurrentStage(AppStage.WARM_UP);
  };

  const handleWarmUpComplete = (xpEarned: number) => {
    setGlobalXp(prev => prev + xpEarned + 40); // extra calibration bonus!
    setCurrentStage(AppStage.SOCRATIC_LEARNING);
  };

  const handleAddXp = (amount: number) => {
    setGlobalXp(prev => prev + amount);
  };

  const handleLogout = () => {
    sounds.playFailure();
    setUserSession({
      email: null,
      name: null,
      isAuthenticated: false,
      avatarUrl: null
    });
    setCurrentStage(AppStage.AUTHENTICATION);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex flex-col relative overflow-hidden font-sans">
      {/* Immersive background decoration blur nodes */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[160px] rounded-full pointer-events-none"></div>
      
      {/* GLOBAL HEADER BAR */}
      <header className="h-16 px-6 flex items-center justify-between border-b border-white/10 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border-2 border-indigo-500 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.3)]">
            <Sparkles className="w-5.5 h-5.5 text-indigo-400 fill-slate-950/20" />
          </div>
          <div>
            <h1 className="text-sm font-black text-white font-sans tracking-tight block">LOGIC.IO <span className="text-[10px] text-indigo-400 italic">LEARN</span></h1>
            <span className="text-[9px] text-slate-500 font-mono tracking-widest uppercase block">Adaptive Socratic Engine</span>
          </div>
        </div>

        {/* Workspace Quick Switcher */}
        <div className="p-1 bg-slate-950/60 border border-white/10 rounded-xl flex space-x-1 backdrop-blur-sm shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)]">
          <button
            onClick={() => {
              sounds.playSuccess();
              setActiveWorkspace('playground');
            }}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeWorkspace === 'playground'
                ? 'bg-indigo-600 text-white font-black border-b-2 border-indigo-800 shadow-[0_3px_10px_rgba(99,102,241,0.4)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Tv className="w-4 h-4 text-indigo-300" />
            <span>Interactive Simulator</span>
          </button>

          <button
            onClick={() => {
              sounds.playSuccess();
              setActiveWorkspace('blueprint');
            }}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeWorkspace === 'blueprint'
                ? 'bg-indigo-600 text-white font-black border-b-2 border-indigo-800 shadow-[0_3px_10px_rgba(99,102,241,0.4)]'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <FileText className="w-4 h-4 text-indigo-300" />
            <span>Technical Blueprint</span>
          </button>
        </div>

        {/* User Account State Tracker */}
        {userSession.isAuthenticated ? (
          <div className="flex items-center space-x-3 bg-slate-950/50 border border-white/10 px-3.5 py-1.5 rounded-xl">
            <div className="text-right">
              <span className="text-xs font-bold text-white block font-sans">{userSession.name}</span>
              <span className="text-[10px] text-emerald-400 font-mono flex items-center justify-end gap-1 font-bold bg-emerald-500/10 px-1.5 rounded border border-emerald-500/20">
                <Flame className="w-3 h-3 text-emerald-400 fill-emerald-950/20 animate-pulse" /> {streakCount} Days active
              </span>
            </div>
            {userSession.avatarUrl ? (
              <img src={userSession.avatarUrl} alt="Avatar" referrerPolicy="no-referrer" className="w-8 h-8 rounded-full border border-indigo-505/40 shadow-[0_0_8px_rgba(99,102,241,0.4)]" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border border-white/20 shadow-[0_0_10px_rgba(99,102,241,0.5)] flex items-center justify-center text-xs font-bold font-mono">
                {userSession.name?.slice(0, 2).toUpperCase()}
              </div>
            )}
            <button
              onClick={handleLogout}
              className="text-slate-500 hover:text-rose-400 transition cursor-pointer ml-1"
              title="Logout session"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center bg-slate-950/50 border border-white/10 px-3 py-1.5 rounded-xl text-[10.5px] font-mono text-slate-400 gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
            <span>Developer Sandbox Environment</span>
          </div>
        )}
      </header>

      {/* CORE FRAME CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 z-10">
        
        {activeWorkspace === 'blueprint' ? (
          // Tab A: Specifications Blueprint Hub
          <div className="h-[680px]">
            <InteractiveBlueprintDoc />
          </div>
        ) : (
          // Tab B: Interactive Client Simulator Playground
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            {/* Left side: intake and active workspace stages */}
            <div className="lg:col-span-3 space-y-6">
              
              {/* Simulation Phase Indicators header */}
              <div className="bg-slate-900/40 border border-slate-900/60 p-4 rounded-xl flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block font-sans">Active workflow tracking:</span>
                  <div className="flex items-center space-x-2">
                    <div className={`px-2.5 py-1 text-[9.5px] font-bold rounded ${
                      currentStage === AppStage.AUTHENTICATION 
                        ? 'bg-cyan-500/10 border border-cyan-500/50 text-cyan-25' 
                        : 'bg-slate-900 text-slate-400 border border-transparent'
                    }`}>
                      1. Onboarding Mock
                    </div>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                    <div className={`px-2.5 py-1 text-[9.5px] font-bold rounded ${
                      currentStage === AppStage.MOOD_INTAKE 
                        ? 'bg-cyan-500/10 border border-cyan-500/50 text-cyan-25' 
                        : 'bg-slate-900 text-slate-400 border border-transparent'
                    }`}>
                      2. Cognitive Slider
                    </div>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                    <div className={`px-2.5 py-1 text-[9.5px] font-bold rounded ${
                      currentStage === AppStage.WARM_UP 
                        ? 'bg-cyan-500/10 border border-cyan-500/50 text-cyan-25' 
                        : 'bg-slate-900 text-slate-400 border border-transparent'
                    }`}>
                      3. Personalized Matcher
                    </div>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                    <div className={`px-2.5 py-1 text-[9.5px] font-bold rounded ${
                      currentStage === AppStage.SOCRATIC_LEARNING 
                        ? 'bg-cyan-500/10 border border-cyan-500/50 text-cyan-25' 
                        : 'bg-slate-900 text-slate-400 border border-transparent'
                    }`}>
                      4. Socratic Console
                    </div>
                  </div>
                </div>

                {/* Reset controls */}
                {currentStage !== AppStage.AUTHENTICATION && (
                  <button
                    onClick={() => {
                      sounds.playSuccess();
                      setCurrentStage(AppStage.MOOD_INTAKE);
                    }}
                    className="text-[10px] text-cyan-400 hover:text-cyan-350 flex items-center gap-1 font-mono hover:underline cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Start over intake
                  </button>
                )}
              </div>

              {/* STAGE CONTROLLERS */}
              {currentStage === AppStage.AUTHENTICATION && (
                <div className="py-6">
                  <OnboardingSimulator onLogin={handleLogin} />
                </div>
              )}

              {currentStage === AppStage.MOOD_INTAKE && (
                <div className="py-6">
                  <MoodAssessment onSelectMood={handleMoodSelection} />
                </div>
              )}

              {currentStage === AppStage.WARM_UP && (
                <div className="py-6">
                  <WarmUps mood={selectedMood} onWarmUpComplete={handleWarmUpComplete} />
                </div>
              )}

              {currentStage === AppStage.SOCRATIC_LEARNING && (
                <div className="animate-fade-in">
                  <SocraticConsole 
                    mood={selectedMood} 
                    globalXp={globalXp} 
                    addXp={handleAddXp} 
                    streakCount={streakCount}
                    onBackToHub={() => setCurrentStage(AppStage.CURRICULUM_HUBS)} 
                  />
                </div>
              )}

            </div>

            {/* Right side: Persistent Socratic Leaderboard */}
            <div className="lg:col-span-1">
              <Leaderboard globalXp={globalXp} currentUser={userSession} />
            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-950/40 border-t border-white/5 px-6 py-4 mt-auto text-center flex flex-col md:flex-row justify-between items-center text-[11px] text-slate-500 backdrop-blur-sm z-10">
        <div>
          © 2026 LOGIC.IO Socratic Platform. All specs compiled natively.
        </div>
        <div className="flex space-x-4 mt-2 md:mt-0 font-mono">
          <span>OAUTH: ACTIVE</span>
          <span>SESSION: JWT COOKIES</span>
          <span>THEME: IMMERSIVE</span>
        </div>
      </footer>

    </div>
  );
}
