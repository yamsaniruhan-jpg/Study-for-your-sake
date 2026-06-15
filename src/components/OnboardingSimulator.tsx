/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserSession } from '../types';
import { Bookmark, Shield, KeyRound, UserCheck, AlertCircle, ArrowRight } from 'lucide-react';
import { sounds } from '../utils/sound';

interface Props {
  onLogin: (session: UserSession) => void;
}

export default function OnboardingSimulator({ onLogin }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');
  const [showTokenInsight, setShowTokenInsight] = useState(false);

  const handleGoogleLogin = () => {
    sounds.playSuccess();
    onLogin({
      email: 'crvv913@gmail.com',
      name: 'Google Student',
      isAuthenticated: true,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100'
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (isSignUp && !name)) {
      setError('Please fill in all required fields');
      sounds.playFailure();
      return;
    }

    sounds.playSuccess();
    onLogin({
      email,
      name: isSignUp ? name : email.split('@')[0],
      isAuthenticated: true,
      avatarUrl: null
    });
  };

  return (
    <div className="bg-gradient-to-b from-[#0b1329] to-[#050b1b] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6 max-w-sm mx-auto w-full relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-xl rounded-full pointer-events-none"></div>
      
      <div className="text-center space-y-2">
        <div className="inline-flex justify-center items-center w-12 h-12 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 mb-2 shadow-[0_0_15px_rgba(99,102,241,0.15)]">
          <Shield className="w-5 h-5 text-indigo-400" />
        </div>
        <h3 className="text-xl font-black text-white tracking-tight font-sans">Onboarding Gateway</h3>
        <p className="text-xs text-slate-400">Initialize a secure student session to record streaks & multipliers</p>
      </div>

      {error && (
        <div className="bg-rose-950/20 border border-rose-800/40 rounded-lg p-3 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-rose-400 mt-0.5 flex-shrink-0" />
          <span className="text-[11px] text-rose-300 font-sans">{error}</span>
        </div>
      )}

      {/* Social Google OAuth Button */}
      <button
        onClick={handleGoogleLogin}
        className="w-full flex items-center justify-center space-x-3 bg-white hover:bg-slate-50 text-slate-900 py-2.5 rounded-xl font-bold tracking-wide text-xs transition duration-200 border border-slate-200 cursor-pointer shadow-[0_2px_4px_rgba(0,0,0,0.05)]"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24">
          <path
            fill="#EA4335"
            d="M5.266 9.765A7.077 7.077 0 0112 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.354 0 3.332 2.68 1.455 6.618l3.81 3.147z"
          />
          <path
            fill="#4285F4"
            d="M16.04 15.34c-1.127.737-2.483 1.18-4.04 1.18-3.327 0-6.14-2.288-7.149-5.385l-3.836 3.163C2.88 18.236 7.11 21 12 21c3.118 0 5.991-1.073 8.082-2.918l-4.042-2.742z"
          />
          <path
            fill="#34A853"
            d="M12 16.52c-1.557 0-2.913-.443-4.04-1.18L3.918 18.08C5.991 19.927 8.882 21 12 21c4.89 0 9.12-2.764 10.963-6.71l-3.837-3.16c-1.009 3.097-3.822 5.39-11.126 5.39zm0-12.04c1.557 0 2.913.443 4.04 1.18l4.042-2.742C18.009 1.073 15.118 0 12 0 7.11 0 2.88 2.764 1.037 6.71l3.837 3.16C5.882 6.773 8.696 4.48 12 4.48z"
          />
          <path
            fill="#FBBC05"
            d="M23.49 12.273c0-.818-.073-1.609-.209-2.373H12v4.5h6.445a5.509 5.509 0 01-2.39 3.614l4.04 2.74C22.455 18.914 24 15.864 24 12.273z"
          />
        </svg>
        <span className="font-sans text-[12px] font-bold">Continue with Google</span>
      </button>

      <div className="relative flex py-1 items-center">
        <div className="flex-grow border-t border-white/5"></div>
        <span className="flex-shrink mx-4 text-[9px] text-slate-500 font-mono uppercase tracking-widest">or email fallback</span>
        <div className="flex-grow border-t border-white/5"></div>
      </div>

      {/* Traditional Email Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {isSignUp && (
          <div className="space-y-1">
            <label className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Your Name</label>
            <input
              type="text"
              placeholder="Duolingo Learner"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#030812] border border-white/10 focus:border-indigo-500/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/20 transition font-sans"
            />
          </div>
        )}

        <div className="space-y-1">
          <label className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Email Address</label>
          <input
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#030812] border border-white/10 focus:border-indigo-500/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/20 transition font-sans"
          />
        </div>

        <div className="space-y-1 font-sans">
          <div className="flex justify-between items-center">
            <label className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Password</label>
          </div>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#030812] border border-white/10 focus:border-indigo-500/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/20 transition"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-3 px-4 rounded-xl text-xs tracking-wider transition-all duration-200 border-b-2 border-indigo-800 shadow-[0_4px_12px_rgba(99,102,241,0.3)] hover:shadow-[0_4px_20px_rgba(99,102,241,0.4)] flex items-center justify-center space-x-1.5 uppercase cursor-pointer"
        >
          <span>{isSignUp ? 'Generate Account' : 'Secure Login'}</span>
          <ArrowRight className="w-3.5 h-3.5 text-indigo-200" />
        </button>
      </form>

      {/* Switch state and security toggle */}
      <div className="flex flex-col space-y-3 pt-2 text-center">
        <button
          onClick={() => setIsSignUp(!isSignUp)}
          className="text-[11px] text-indigo-400 hover:text-indigo-300 font-sans transition"
        >
          {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Create one"}
        </button>

        <button
          onClick={() => setShowTokenInsight(!showTokenInsight)}
          className="inline-flex items-center justify-center gap-1.5 text-[10px] font-mono text-slate-500 hover:text-slate-400 mt-2 transition"
        >
          <KeyRound className="w-3.5 h-3.5 text-indigo-500/70" />
          <span>{showTokenInsight ? 'Hide JWT Mechanism' : 'Show Token Exchange Specs'}</span>
        </button>
      </div>

      {showTokenInsight && (
        <div className="bg-[#030712] rounded-xl p-4 border border-white/10 font-mono text-[10px] text-slate-400 space-y-3 animate-fade-in leading-relaxed">
          <span className="font-bold text-indigo-400 flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-indigo-400" /> PHASE 1: TOKEN TRANSCRIPT (JWT)
          </span>
          <p>
            When a student logs in via Google, a signed credential maps to user data. The backend generates a secure, tokenized Session packaged into an HTTP-Only cookie.
          </p>
          <div className="bg-slate-950 p-2.5 rounded border border-white/5 text-[9px] overflow-x-auto text-slate-300">
{`// Token Payload Mock-up
{
  "sub": "google-oauth2|1005100289",
  "name": "crvv913@gmail.com",
  "role": "student",
  "iat": 1781520000,
  "exp": 1782124800
}`}
          </div>
          <span className="block text-[9px] text-slate-500">
            Cookie Configuration: <code className="text-cyan-600">secure: true; httpOnly: true; sameSite: 'Strict'</code>
          </span>
        </div>
      )}
    </div>
  );
}
