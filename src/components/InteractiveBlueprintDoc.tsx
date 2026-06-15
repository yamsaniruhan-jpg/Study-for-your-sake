/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Compass, 
  Cpu, 
  MessageSquare, 
  Map, 
  Copy, 
  Check, 
  Terminal, 
  Workflow, 
  BookOpen, 
  ShieldCheck 
} from 'lucide-react';

export default function InteractiveBlueprintDoc() {
  const [activeTab, setActiveTab] = useState<'widgets' | 'architecture' | 'prompts' | 'roadmap'>('widgets');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const widgetData = [
    {
      title: "Widget 1: Python Drag-&-Drop Block Assembler",
      context: "Duplicates the visual tactile feel of Duolingo but for logical structures. Instead of heavy syntax-typing on mobile screens, the user handles executable block structures.",
      schema: `{
  "type": "block_reorder",
  "prompt": "Arrange the code blocks to define a recursive Fibonacci function:",
  "correct_order": ["def fib(n):", "  if n <= 1:", "    return n", "  return fib(n-1) + fib(n-2)"],
  "distractors": ["  return fib(n-1) * n", "elif n == 2:"]
}`,
      details: "Rendered as floating tactile tiles using Framer Motion's layout animations. Upon triggering validation, it compares the current list index against the 'correct_order' index and renders instant side-borders (green/red) and triggers synthesized audio."
    },
    {
      title: "Widget 2: Calculus Derivative Infinite Slider (Tangent Slope)",
      context: "Replicates Brilliant's tactile mathematical widgets. Math is observed, not memorized. Users slide control coordinates to visually approximate derivative properties.",
      schema: `{
  "type": "slider_derivative",
  "function_curve": "f(x) = x^2 - 4x + 3",
  "target_tangent_slope": 2,
  "start_range": -5,
  "end_range": 5,
  "hint": "Slide x until the tangent line matches the parallel dashed goal line."
}`,
      details: "Implements high-frequency HTML5 Canvas rendering of curves and custom mathematical linear approximations. Leverages an SVG overlay to render live coordinate markers, tracing tangents with active calculations."
    },
    {
      title: "Widget 3: Socratic Fill-In-The-Blank Logic Parser",
      context: "Direct bite-sized statement with micro-inputs. Tests conceptual understanding without forcing full paragraph answers.",
      schema: `{
  "type": "fill_blanks",
  "sentence": "In programming, a function that calls itself is known as [BLANK1]. This requires a [BLANK2] case to prevent stack overflow.",
  "answers": {
    "BLANK1": ["recursive", "recursion"],
    "BLANK2": ["base", "exit", "terminating"]
  }
}`,
      details: "Generates aligned HTML inputs within the paragraph stream. Sanitizes characters dynamically (trimming, lowercasing) and provides real-time soft focus warnings."
    },
    {
      title: "Widget 4: Tactical Chess Coordinates Selector",
      context: "Interactive strategic thinker. Prompts the user with board positions to execute tactical solutions.",
      schema: `{
  "type": "chess_tactical",
  "fen": "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3",
  "prompt": "Find the winning fork move for the White Knight.",
  "correct_move": { "from": "f3", "to": "xe5" }
}`,
      details: "A custom 8x8 viewport scaled dynamically. Highlights candidate squares upon clicking, resolving tactical evaluations directly against target states."
    }
  ];

  const systemPrompt = `[SYSTEM CORE: SOCRATIC TUITION PROTOCOL]
You are a playful, hyper-visual Socratic AI Tutor. You teach Computer Science, Math, and Chess.
Your primary directive is: NEVER dump long text blocks or answers. No more than 2 sentences of explanation at any time.

[STUDENT ENGAGEMENT LOOP]
1. INTRODUCE: Explain exactly one micro-concept in 1 or 2 conversational sentences.
2. ENGAGE: Ask the user to apply it immediately using an interactive custom widget.
3. OUTPUT FORMAT: You must format your response as a strict JSON schema containing:
   - "explanation": "Bite-sized conversational instruction"
   - "widget_type": "block_reorder" | "slider_derivative" | "fill_blanks" | "chess_tactical"
   - "widget_data": <Target interactive configuration matches the chosen schema>
   - "scaffolding_hint": "Micro-hint if user fails"

[ADAPTIVE RESPONSE LAYER]
- If Student's Answer is CORRECT:
  Provide a short joyful confirmation (max 10 words) + Introduce the next logical micro-step.
- If Student's Answer is INCORRECT:
  Do not give the answer. Instead, trigger SCAFFOLDING breakdown. Output a simpler micro-step (e.g. split the formula in half or ask about the sub-definition).`;

  const architectureOverview = `
+-----------------------------------------------------------------------------------------+
|                                     FRONTEND (React)                                    |
|                                                                                         |
|   +--------------------------+  +--------------------------+  +----------------------+  |
|   |   Gamification HUD       |  |  Interactive Playgrounds  |  |  OAuth Session Log   |  |
|   |  - Dynamic Level Up      |  |  - Canvas Derivative     |  |  - Cookie Token Store|  |
|   |  - Synthesized Playback  |  |  - Tactical Chess Board  |  |  - AuthGuard Route   |  |
|   +--------------------------+  +--------------------------+  +----------------------+  |
+-----------------------------------------------------------------------------------------+
                                           |
                                 Secure HTTPS Requests
                                           |
                                           v
+-----------------------------------------------------------------------------------------+
|                                 BACKEND API (Express)                                   |
|                                                                                         |
|   +--------------------------+  +--------------------------+  +----------------------+  |
|   |   Auth Routing Proxy     |  |  Gamification Middleware |  |  AI Orchestration    |  |
|   |  - JWT token verifying   |  |  - Streak calendar updates|  |  - Gemini 2.5 context|  |
|   |  - Google Account map    |  |  - Level/XP validation   |  |  - Socratic wrapper  |  |
|   +--------------------------+  +--------------------------+  +----------------------+  |
+-----------------------------------------------------------------------------------------+
                                           |
                              Secured Streaming Gateway
                                           v
+-----------------------------------------------------------------------------------------+
|                                 PERSISTENT DATA STORE                                   |
|                                                                                         |
|   +---------------------------+  +--------------------------+  +---------------------+  |
|   |        Users Table        |  |     Streaks Ledger       |  |   Core Lesson Map   |  |
|   |  - Auth identifiers       |  |  - Consecutive logins    |  |  - Content graph    |  |
|   |  - Total accumulated XP   |  |  - Last-active timestamp |  |  - Adaptive pathways|  |
|   +---------------------------+  +--------------------------+  +---------------------+  |
+-----------------------------------------------------------------------------------------+
`;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl h-full flex flex-col">
      {/* Header and Branding */}
      <div className="bg-slate-950 p-6 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Workflow className="w-8 h-8 text-cyan-400" />
          <div>
            <h2 className="text-xl font-bold text-white font-sans tracking-tight">System Specification</h2>
            <p className="text-xs text-slate-400">Project Blueprint & Architecture Guide</p>
          </div>
        </div>
        <div className="text-xs text-slate-500 font-mono bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800">
          SECURE PROTOCOL v1.4
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="bg-slate-900/60 p-2 border-b border-slate-800 flex gap-1 overflow-x-auto">
        <button
          onClick={() => setActiveTab('widgets')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
            activeTab === 'widgets' 
              ? 'bg-gradient-to-r from-cyan-900/40 to-blue-900/40 border border-cyan-800/60 text-cyan-25' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
          }`}
        >
          <Compass className="w-4 h-4 text-cyan-400" />
          <span>Tactile Widgets</span>
        </button>

        <button
          onClick={() => setActiveTab('architecture')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
            activeTab === 'architecture' 
              ? 'bg-gradient-to-r from-cyan-900/40 to-blue-900/40 border border-cyan-800/60 text-cyan-25' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
          }`}
        >
          <Cpu className="w-4 h-4 text-cyan-400" />
          <span>System Architecture</span>
        </button>

        <button
          onClick={() => setActiveTab('prompts')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
            activeTab === 'prompts' 
              ? 'bg-gradient-to-r from-cyan-900/40 to-blue-900/40 border border-cyan-800/60 text-cyan-25' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
          }`}
        >
          <MessageSquare className="w-4 h-4 text-cyan-400" />
          <span>Socratic AI Strategy</span>
        </button>

        <button
          onClick={() => setActiveTab('roadmap')}
          className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
            activeTab === 'roadmap' 
              ? 'bg-gradient-to-r from-cyan-900/40 to-blue-900/40 border border-cyan-800/60 text-cyan-25' 
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
          }`}
        >
          <Map className="w-4 h-4 text-cyan-400" />
          <span>MVP Implementation Roadmap</span>
        </button>
      </div>

      {/* Main Content Content Scroll */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        
        {/* TACTILE WIDGETS TAB */}
        {activeTab === 'widgets' && (
          <div className="space-y-6">
            <div className="bg-slate-950/60 border border-slate-800/60 rounded-xl p-5">
              <h3 className="text-sm font-bold text-slate-200 mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" /> UX Philosophy: Tactile Widgets & No Text Walls
              </h3>
              <p className="text-xs leading-relaxed text-slate-400">
                Borrowing from Brilliant and Duolingo, cognitive processing load must be extremely low. Large, blocky text dumps are split up. Instruction is injected through interactive canvas graphs, coordinate matching, chess diagrams, and code tiles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {widgetData.map((w, idx) => (
                <div key={idx} className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex flex-col">
                  <div className="bg-slate-900 p-4 border-b border-slate-800 flex justify-between items-center">
                    <span className="text-xs font-bold text-white font-sans">{w.title}</span>
                    <button
                      onClick={() => copyToClipboard(w.schema, `schema-${idx}`)}
                      className="text-slate-500 hover:text-cyan-400 transition"
                      title="Copy widget schema"
                    >
                      {copiedText === `schema-${idx}` ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <div className="p-4 flex-1 space-y-3">
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{w.context}</p>
                    <div className="relative">
                      <pre className="bg-slate-950/90 text-slate-300 rounded p-3 text-[10px] font-mono leading-relaxed border border-slate-800 overflow-x-auto">
                        <code>{w.schema}</code>
                      </pre>
                    </div>
                    <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800/50">
                      <span className="text-[10px] font-bold text-slate-300 uppercase block mb-1">Visual Backend & Frontend Listeners:</span>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{w.details}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SYSTEM ARCHITECTURE TAB */}
        {activeTab === 'architecture' && (
          <div className="space-y-6">
            <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
              <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex justify-between items-center">
                <span className="text-xs font-bold text-white font-mono flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" /> FLOW CHART: SYSTEM ARTIFACTS
                </span>
                <button
                  onClick={() => copyToClipboard(architectureOverview, 'arch')}
                  className="text-slate-500 hover:text-cyan-400 transition"
                >
                  {copiedText === 'arch' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <pre className="p-4 text-[10px] font-mono text-cyan-300 bg-slate-950 overflow-x-auto whitespace-pre leading-relaxed">
                {architectureOverview}
              </pre>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block font-sans">1. Gamification Engine</span>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  The client state operates a synchronized hook loop managing streak counts, active levels, and total current experience points. XP gains instantly trigger floating score indicator overlays and scale the level progress bar indicator.
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block font-sans">2. Secure Google Auth Flow</span>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Google OAuth login returns a signed JWT credential to the frontend, which is packed into a secure HttpOnly cookie. The Express backend validates the token signatures on every route, mapping credentials to dynamic SQL user records.
                </p>
              </div>

              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-2">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block font-sans">3. AI Orchestration Router</span>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Sits between client and Gemini endpoints. Takes user interaction outputs, history threads, and cognitive energy indexes, rewriting system prompts on-the-fly to ensure the LLM structures valid JSON widgets for instant visual rendering.
                </p>
              </div>
            </div>

            {/* Structured Schema and Table Blueprint */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
              <h4 className="text-xs font-bold text-slate-300 font-sans uppercase tracking-wider">DATABASE SCHEMA BLUEPRINT (Drizzle PostgreSQL)</h4>
              <div className="overflow-x-auto">
                <pre className="bg-slate-900 border border-slate-800 text-[10px] font-mono p-4 rounded text-slate-300 overflow-x-auto">
{`import { pgTable, text, timestamp, integer, boolean } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: text("id").primaryKey(), // Google Auth Unique ID
  email: text("email").notNull().unique(),
  displayName: text("display_name"),
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userGamification = pgTable("user_gamification", {
  userId: text("user_id").references(() => users.id).primaryKey(),
  xp: integer("xp").default(0).notNull(),
  level: integer("level").default(1).notNull(),
  streakDays: integer("streak_days").default(0).notNull(),
  lastActive: timestamp("last_active"),
});

export const userProgress = pgTable("user_progress", {
  id: text("id").primaryKey(),
  userId: text("user_id").references(() => users.id).notNull(),
  courseId: text("course_id").notNull(),
  completedSteps: integer("completed_steps").default(0).notNull(),
  accuracyRating: integer("accuracy_rating").default(100).notNull(),
});`}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* SOCRATIC AI STRATEGY TAB */}
        {activeTab === 'prompts' && (
          <div className="space-y-6">
            <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
              <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex justify-between items-center font-sans">
                <span className="text-xs font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4.5 h-4.5 text-cyan-400" /> SYSTEM PROMPT EXECUTION SCHEMA
                </span>
                <button
                  onClick={() => copyToClipboard(systemPrompt, 'prompt')}
                  className="bg-slate-800 text-slate-300 hover:text-cyan-400 px-2.5 py-1 text-[10px] rounded border border-slate-700 transition flex items-center gap-1 font-mono"
                >
                  {copiedText === 'prompt' ? <><Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!</> : <><Copy className="w-3.5 h-3.5" /> Copy Prompt</>}
                </button>
              </div>
              <div className="p-4 bg-slate-950 font-mono text-[11px] text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed border-b border-slate-800 max-h-[380px] overflow-y-auto">
                {systemPrompt}
              </div>
              <div className="p-4 bg-slate-900/60 text-xs font-sans text-slate-400 leading-relaxed space-y-2">
                <span className="font-bold text-slate-300 block uppercase tracking-wider text-[10px]">Orchestrator Execution Pattern:</span>
                <p>
                  To secure complete consistency, the server forces Gemini to execute the prompt under a <strong className="text-cyan-300">Structured Schema Response</strong> mode (JSON Schema configuration). By declaring a rigorous output type map, we guarantee that the model never returns invalid brackets, rogue conversational dialogue, or standard paragraphs.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* MVP ROADMAP TAB */}
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            <div className="bg-slate-950/60 p-5 border border-slate-800/80 rounded-xl">
              <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">Engineering Blueprint</span>
              <h3 className="text-sm font-bold text-white font-sans mt-1">6-Phase Aggressive MVP Timeline</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
                Designed to deliver a beautiful, scalable framework in a structured sequence, starting from user authentications up to intelligent, mood-adaptive paths.
              </p>
            </div>

            <div className="space-y-4">
              <div className="border border-slate-800 rounded-xl bg-slate-950 p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-cyan-500"></div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-white font-sans">PHASE 1: Core OAuth Social Sign-In & Cookie Session Storage</span>
                  <span className="text-[10px] text-cyan-400 font-mono font-bold bg-slate-900 border border-slate-850 px-2 py-1 rounded">WEEK 1</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
                  Setup Google Developer Console, configure OAuth Client Credentials, and craft custom Express callback routers verifying token scopes. Establish secure stateful session management with cryptographically signed JSON Web Tokens (JWT) mapped to server databases.
                </p>
              </div>

              <div className="border border-slate-800 rounded-xl bg-slate-950 p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-cyan-500"></div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-white font-sans">PHASE 2: Interactive Tactile Component Library</span>
                  <span className="text-[10px] text-cyan-400 font-mono font-bold bg-slate-900 border border-slate-850 px-2 py-1 rounded">WEEK 2</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
                  Code the interactive view widgets of the learning tracks (Python assembler, Derivative tangent lines slider, Chess interactive grid coordinate selector). Integrate Web Audio API audio synthesis loops playing tactile chimes on positive responses.
                </p>
              </div>

              <div className="border border-slate-800 rounded-xl bg-slate-950 p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-cyan-500"></div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-white font-sans">PHASE 3: Onboarding & Mood Assessment Intake Panel</span>
                  <span className="text-[10px] text-cyan-400 font-mono font-bold bg-slate-900 border border-slate-850 px-2 py-1 rounded">WEEK 3</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
                  Publish the Cognitive Intake module. Hook up slider listeners feeding emotional indicators to responsive state managers. Assemble the customized mini warm-ups matching appropriate physical moods.
                </p>
              </div>

              <div className="border border-slate-800 rounded-xl bg-slate-950 p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-cyan-500"></div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-white font-sans">PHASE 4: Socratic AI Orchestration Gateway</span>
                  <span className="text-[10px] text-cyan-400 font-mono font-bold bg-slate-900 border border-slate-850 px-2 py-1 rounded">WEEK 4</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
                  Write the structured prompting wrappers targeting Gemini models. Code the adaptive scaffolding controller on Express, keeping historical response vectors and returning lighter, sub-structured scaffolds on errors.
                </p>
              </div>

              <div className="border border-slate-800 rounded-xl bg-slate-950 p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-cyan-500"></div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-white font-sans">PHASE 5: Gamification Engine & Habit Loop HUD</span>
                  <span className="text-[10px] text-cyan-400 font-mono font-bold bg-slate-900 border border-slate-850 px-2 py-1 rounded">WEEK 5</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
                  Assemble status indicators, current level tiers, daily cumulative streaks trackers, and locked reward triggers. Bind achievement unlocks to responsive particle effect libraries.
                </p>
              </div>

              <div className="border border-slate-800 rounded-xl bg-slate-950 p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-cyan-500"></div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-white font-sans">PHASE 6: Core Curriculum releases & Global Beta Deployment</span>
                  <span className="text-[10px] text-cyan-400 font-mono font-bold bg-slate-900 border border-slate-850 px-2 py-1 rounded">WEEK 6</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-sans mt-2">
                  Pre-load full curriculum maps (Chess puzzles, Calculus slopes, Python structures). Release beta platform across testing pools, compiling accuracy analytics and telemetry logs to fine-tune AI socratic scaffolding logic.
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
