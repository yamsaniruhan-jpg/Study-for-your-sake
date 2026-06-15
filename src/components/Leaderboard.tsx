/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { UserSession } from '../types';
import { 
  Trophy, 
  Users, 
  Zap, 
  Sparkles, 
  ChevronUp, 
  Medal, 
  Activity, 
  UserCheck, 
  Flame, 
  Tv, 
  Award,
  BookOpen
} from 'lucide-react';
import { sounds } from '../utils/sound';

interface Props {
  globalXp: number;
  currentUser: UserSession;
}

interface LeaderboardUser {
  id: string;
  name: string;
  xp: number;
  streak: number;
  focusArea: string;
  moodState: string;
  avatarUrl: string | null;
  isCurrentUser?: boolean;
}

const DEFAULT_PEERS: LeaderboardUser[] = [
  { id: '1', name: 'Hypatia of Alexandria', xp: 480, streak: 8, focusArea: 'STEM Math & Calculus', moodState: 'Laser-Focused', avatarUrl: null },
  { id: '2', name: 'Grace Hopper', xp: 350, streak: 5, focusArea: 'Compiler Architecture', moodState: 'Energetic', avatarUrl: null },
  { id: '3', name: 'Alan Turing', xp: 240, streak: 6, focusArea: 'Enigma Logic & CS', moodState: 'Laser-Focused', avatarUrl: null },
  { id: '4', name: 'Ada Lovelace', xp: 150, streak: 4, focusArea: 'Analytical Engine', moodState: 'Tired', avatarUrl: null },
  { id: '5', name: 'René Descartes', xp: 45, streak: 2, focusArea: 'Coordinate Geometry', moodState: 'Stressed', avatarUrl: null },
];

export default function Leaderboard({ globalXp, currentUser }: Props) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [socialFeed, setSocialFeed] = useState<string>('Welcome to the Socratic Arena! Solve puzzles to raise your rank.');
  const [selectedUser, setSelectedUser] = useState<LeaderboardUser | null>(null);
  const [userRank, setUserRank] = useState<number>(0);
  const [prevRank, setPrevRank] = useState<number | null>(null);

  // 1. Initialize & load from localStorage
  useEffect(() => {
    const savedLeads = localStorage.getItem('logic_io_leaderboard_peers');
    if (savedLeads) {
      try {
        setLeaderboard(JSON.parse(savedLeads));
      } catch (err) {
        setLeaderboard(DEFAULT_PEERS);
      }
    } else {
      setLeaderboard(DEFAULT_PEERS);
    }
  }, []);

  // 2. Map current user's actual XP dynamically & sort
  useEffect(() => {
    const activeUserName = currentUser.isAuthenticated && currentUser.name ? currentUser.name : 'You (Learner)';
    const activeUserAvatar = currentUser.avatarUrl;

    // Filter out previous current-user row, clean peers, then insert current user with latest globalXp
    const filteredPeers = leaderboard.filter(u => u.id !== 'current_user' && !u.isCurrentUser);
    
    // Fallback if empty state
    const baseList = filteredPeers.length > 0 ? filteredPeers : DEFAULT_PEERS;

    const updatedUserRow: LeaderboardUser = {
      id: 'current_user',
      name: activeUserName,
      xp: globalXp,
      streak: currentUser.isAuthenticated ? 4 : 1, // dynamically map active streak
      focusArea: 'Adaptive Intake',
      moodState: 'Laser-Focused',
      avatarUrl: activeUserAvatar,
      isCurrentUser: true
    };

    const combined = [...baseList, updatedUserRow];
    
    // Sort descending by XP
    combined.sort((a, b) => b.xp - a.xp);

    // Save sorted board to memory and localStorage
    setLeaderboard(combined);
    localStorage.setItem('logic_io_leaderboard_peers', JSON.stringify(combined.filter(u => u.id !== 'current_user')));

    // Find current user's new rank
    const newRank = combined.findIndex(u => u.id === 'current_user') + 1;
    
    if (prevRank !== null && newRank < prevRank) {
      // Rank improved (e.g. rank 4 -> rank 3 matches a lower number index)
      sounds.playSuccess();
      setSocialFeed(`✨ Splendid rank up! You surpassed ${combined[newRank].name} and reached Rank #${newRank}!`);
    }
    setPrevRank(newRank);
    setUserRank(newRank);
  }, [globalXp, currentUser, leaderboard.length]);

  // 3. Simulate peer progression timer (social motivation)
  useEffect(() => {
    const interval = setInterval(() => {
      // Only simulate sometimes to avoid spamming
      if (Math.random() < 0.4 && leaderboard.length > 0) {
        const peersOnly = leaderboard.filter(u => u.id !== 'current_user');
        if (peersOnly.length === 0) return;
        
        const randomPeerIdx = Math.floor(Math.random() * peersOnly.length);
        const selectedPeer = peersOnly[randomPeerIdx];
        
        const xpBoost = [15, 30, 45][Math.floor(Math.random() * 3)];
        
        const updatedPeers = leaderboard.map(u => {
          if (u.id === selectedPeer.id) {
            return { ...u, xp: u.xp + xpBoost };
          }
          return u;
        });

        // re-sort
        updatedPeers.sort((a, b) => b.xp - a.xp);
        setLeaderboard(updatedPeers);

        // write back to local storage (excluding current_user)
        localStorage.setItem('logic_io_leaderboard_peers', JSON.stringify(updatedPeers.filter(u => u.id !== 'current_user')));

        const feedTemplates = [
          `🔥 ${selectedPeer.name} just resolved a Tangent inflection puzzle! (+${xpBoost} XP)`,
          `⚡ ${selectedPeer.name} solved a Speed Logic Surge block on fire! (+${xpBoost} XP)`,
          `🎯 ${selectedPeer.name} conquered the Strategic Chess fork exercise! (+${xpBoost} XP)`,
          `🧠 ${selectedPeer.name} completed a Socratic proof step! (+${xpBoost} XP)`,
        ];
        
        setSocialFeed(feedTemplates[Math.floor(Math.random() * feedTemplates.length)]);
      }
    }, 45000); // every 45s for lifelike updates

    return () => clearInterval(interval);
  }, [leaderboard]);

  const getRankBadge = (rank: number) => {
    if (rank === 1) return <Medal className="w-4 h-4 text-amber-400 fill-amber-400/20" />;
    if (rank === 2) return <Medal className="w-4 h-4 text-slate-300 fill-slate-300/20" />;
    if (rank === 3) return <Medal className="w-4 h-4 text-amber-750 fill-amber-700/10" />;
    return <span className="text-[10px] font-mono font-bold text-slate-500 w-4 block text-center">#{rank}</span>;
  };

  // Find who is ahead of the user
  const userIndex = leaderboard.findIndex(u => u.id === 'current_user');
  const peerAhead = userIndex > 0 ? leaderboard[userIndex - 1] : null;
  const xpDifference = peerAhead ? peerAhead.xp - globalXp : 0;

  return (
    <div className="bg-gradient-to-b from-[#0b1329] to-[#050b1b] border border-white/10 rounded-2xl p-4.5 shadow-2xl relative overflow-hidden flex flex-col h-[520px] justify-between">
      <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 blur-xl rounded-full pointer-events-none"></div>

      {/* Header */}
      <div className="space-y-1.5 pb-3.5 border-b border-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Trophy className="w-4.5 h-4.5 text-indigo-400 animate-pulse" />
            <h3 className="text-sm font-black text-white tracking-widest uppercase font-sans">Socratic Arena</h3>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-mono text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full">
            <Users className="w-3 h-3" />
            <span>6 active</span>
          </div>
        </div>
        <p className="text-[10.5px] text-slate-400 leading-normal font-sans">
          Climb the levels! Other Socratic minds compile answers in real-time.
        </p>
      </div>

      {/* Leaderboard Table List */}
      <div className="flex-1 my-3 overflow-y-auto space-y-1.5 scrollbar-thin pr-1">
        {leaderboard.map((user, idx) => {
          const rank = idx + 1;
          const isMe = user.id === 'current_user';
          
          return (
            <div 
              key={user.id}
              onClick={() => {
                sounds.playSuccess();
                setSelectedUser(user);
              }}
              className={`p-2.5 rounded-xl border flex items-center justify-between transition cursor-pointer ${
                isMe 
                  ? 'bg-indigo-500/10 border-indigo-500/30 text-white shadow-[0_0_12px_rgba(99,102,241,0.12)]' 
                  : 'bg-slate-950/40 border-white/5 hover:border-indigo-500/30 hover:bg-[#0b1329]/50 text-slate-300'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                {/* Rank indicator */}
                <div className="w-5 flex justify-center items-center">
                  {getRankBadge(rank)}
                </div>

                {/* Avatar Initials */}
                <div className={`w-7.5 h-7.5 rounded-lg flex items-center justify-center text-[10.5px] font-bold border ${
                  isMe
                    ? 'bg-gradient-to-tr from-indigo-500 to-purple-500 border-white/20 text-white'
                    : 'bg-slate-950 border-white/5 text-slate-400 font-mono'
                }`}>
                  {user.avatarUrl ? (
                    <img src={user.avatarUrl} alt="avatar" referrerPolicy="no-referrer" className="w-full h-full rounded-lg object-cover" />
                  ) : (
                    user.name.slice(0, 2).toUpperCase()
                  )}
                </div>

                {/* Name & streak */}
                <div className="flex flex-col">
                  <span className={`text-[11.5px] font-sans truncate max-w-[110px] ${
                    isMe ? 'font-extrabold text-indigo-200' : 'font-medium'
                  }`}>
                    {user.name}
                  </span>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="text-[9px] text-slate-500 font-mono tracking-wider flex items-center gap-0.5">
                      <Flame className="w-3 h-3 text-emerald-400 fill-emerald-950/20" /> {user.streak}d
                    </span>
                    <span className="text-[9px] text-slate-500 truncate max-w-[70px] uppercase font-mono">
                      {user.moodState}
                    </span>
                  </div>
                </div>
              </div>

              {/* XP display */}
              <div className="text-right">
                <span className="text-xs font-bold font-mono text-white block">{user.xp} XP</span>
                <span className="text-[9px] text-slate-500 font-mono uppercase block">Level {Math.floor(user.xp / 150) + 1}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Profile Popup / Overlay */}
      {selectedUser && (
        <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm z-30 flex flex-col justify-center p-5 items-center animate-fade-in">
          <div className="bg-gradient-to-b from-[#0b1329] to-[#050b1b] border border-white/10 rounded-2xl p-5 w-full max-w-xs space-y-4 shadow-2xl relative">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 mb-1 shadow-inner">
                {selectedUser.avatarUrl ? (
                  <img src={selectedUser.avatarUrl} alt="Avatar" referrerPolicy="no-referrer" className="w-12 h-12 rounded-full border border-indigo-550/40" />
                ) : (
                  <span className="text-base font-black font-sans">{selectedUser.name.slice(0, 2).toUpperCase()}</span>
                )}
              </div>
              <h4 className="text-sm font-black text-white tracking-wide">{selectedUser.name}</h4>
              <span className="text-[10px] text-indigo-400 font-mono bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 font-bold">
                {selectedUser.isCurrentUser ? 'Active Student (Me)' : 'Socratic Challenger'}
              </span>
            </div>

            <div className="space-y-2 bg-slate-950/60 p-3 rounded-xl border border-white/5 font-mono text-[10px] text-slate-300 leading-normal">
              <div className="flex justify-between">
                <span className="text-slate-500">XP Progress:</span>
                <span className="text-white font-bold">{selectedUser.xp} XP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Tier Level:</span>
                <span className="text-white font-bold">Level {Math.floor(selectedUser.xp / 150) + 1}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Streak:</span>
                <span className="text-white font-bold">{selectedUser.streak} days active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Focus Focus:</span>
                <span className="text-indigo-400 font-bold text-right truncate max-w-[120px]" title={selectedUser.focusArea}>{selectedUser.focusArea}</span>
              </div>
            </div>

            <button
              onClick={() => {
                sounds.playSuccess();
                setSelectedUser(null);
              }}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-2.5 px-3 rounded-xl text-xs uppercase tracking-widest border-b-2 border-indigo-800 transition duration-150"
            >
              Close Details
            </button>
          </div>
        </div>
      )}

      {/* Social Motivation & distance tracking */}
      <div className="space-y-3.5 pt-3.5 border-t border-white/5">
        {peerAhead ? (
          <div className="bg-indigo-500/5 rounded-xl px-3 py-2.5 border border-indigo-500/10 flex items-center justify-between text-[11px] leading-snug">
            <div className="flex items-center space-x-1.5 text-slate-300 font-sans">
              <Zap className="w-3.5 h-3.5 text-indigo-400 fill-current animate-bounce" />
              <span>
                You are <strong>{xpDifference} XP</strong> behind <strong>{peerAhead.name}</strong>
              </span>
            </div>
            <span className="text-[9px] font-mono text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded font-black">
              RANK #{userRank}
            </span>
          </div>
        ) : (
          <div className="bg-emerald-500/5 rounded-xl px-3 py-2.5 border border-emerald-500/10 flex items-center space-x-1.5 text-[11px] text-emerald-300 font-sans">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 fill-current" />
            <span>👑 <strong>Peak Rank Claimed!</strong> You are leading the total Socratic leaderboard!</span>
          </div>
        )}

        {/* Live Arena updates Feed ticker */}
        <div className="bg-slate-950 rounded-xl p-2.5 border border-white/5 flex items-start space-x-2 text-[9.5px] leading-relaxed">
          <Activity className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 mt-0.5 animate-pulse" />
          <span className="text-slate-400 font-sans italic">{socialFeed}</span>
        </div>
      </div>
    </div>
  );
}
