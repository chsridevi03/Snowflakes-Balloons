import React, { useState, useEffect } from 'react';
import { Snowflake, Sparkles, Activity, ShieldAlert, CheckCircle2, Clock } from 'lucide-react';
import CelebrationCanvas from './components/CelebrationCanvas';

export default function App() {
  // Timestamp-based states for activation
  const [snowflakesActiveUntil, setSnowflakesActiveUntil] = useState<number>(0);
  const [balloonsActiveUntil, setBalloonsActiveUntil] = useState<number>(0);

  // Time remaining states for high-end UI countdowns (updated via interval)
  const [snowflakeTimeLeft, setSnowflakeTimeLeft] = useState<number>(0);
  const [balloonTimeLeft, setBalloonTimeLeft] = useState<number>(0);

  // Timer interval to update countdown displays
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      
      const snowLeft = Math.max(0, snowflakesActiveUntil - now);
      setSnowflakeTimeLeft(snowLeft);

      const balloonLeft = Math.max(0, balloonsActiveUntil - now);
      setBalloonTimeLeft(balloonLeft);
    }, 50);

    return () => clearInterval(interval);
  }, [snowflakesActiveUntil, balloonsActiveUntil]);

  // Activate Snowflakes for exactly 5 seconds
  const triggerSnowflakes = () => {
    const duration = 5000; // 5 seconds
    setSnowflakesActiveUntil(Date.now() + duration);
  };

  // Activate Balloons for exactly 5 seconds
  const triggerBalloons = () => {
    const duration = 5000; // 5 seconds
    setBalloonsActiveUntil(Date.now() + duration);
  };

  const isSnowflakeActive = snowflakeTimeLeft > 0;
  const isBalloonActive = balloonTimeLeft > 0;

  return (
    <div id="main-container" className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between overflow-hidden font-sans">
      
      {/* 1. Interactive Animation Layer */}
      <CelebrationCanvas 
        snowflakesActiveUntil={snowflakesActiveUntil} 
        balloonsActiveUntil={balloonsActiveUntil} 
      />

      {/* 2. Structured Ambient Decorative Background Lines */}
      <div id="ambient-bg-lines" className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b12_1px,transparent_1px),linear-gradient(to_bottom,#1e293b12_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div id="gradient-glow" className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[350px] bg-gradient-to-b from-blue-500/5 via-indigo-500/2 to-transparent blur-3xl pointer-events-none" />

      {/* 3. Outer Frame Margins (Formal Branding Bar) */}
      <header id="app-header-bar" className="w-full relative z-20 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3.5">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/15">
            <Activity className="h-4.5 w-4.5 text-slate-50 font-semibold" />
          </div>
          <div>
            <span className="font-sans font-semibold text-sm tracking-wide uppercase text-slate-200">
              Aether Dynamics
            </span>
            <span className="mx-2 text-slate-700">|</span>
            <span className="font-mono text-xs text-slate-400">
              Console v2.6.15
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">
            System Live
          </span>
        </div>
      </header>

      {/* 4. Main Control Console Panel */}
      <main id="primary-workspace" className="flex-grow flex flex-col items-center justify-center p-6 relative z-20">
        <div id="central-control-card" className="w-full max-w-xl bg-slate-900/40 border border-slate-800/80 rounded-2xl p-8 backdrop-blur-xl shadow-2xl relative">
          
          {/* Accent decoration line */}
          <div className="absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-indigo-500/35 to-transparent" />

          {/* Core Title Section */}
          <div className="text-center mb-8">
            <h1 className="font-serif text-3xl font-medium tracking-tight text-white mb-2.5">
              Atmospheric Simulator
            </h1>
            <p className="text-sm text-slate-400 max-w-sm mx-auto font-sans leading-relaxed">
              Initiate highly physics-tuned weather and aerodynamic cell simulations across the visual coordinate canvas.
            </p>
          </div>

          {/* Action Module: Interactive Simulation Buttons */}
          <div id="simulation-commands" className="grid grid-cols-2 gap-4.5 mb-8">
            
            {/* BUTTON 1: SNOWFLAKES */}
            <button
              id="action-btn-snowflakes"
              onClick={triggerSnowflakes}
              className={`group flex flex-col items-center justify-center p-6 rounded-xl border transition-all duration-300 relative cursor-pointer ${
                isSnowflakeActive
                  ? 'bg-blue-950/20 border-blue-500/50 shadow-lg shadow-blue-500/10 scale-[0.99] text-blue-200'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-800/70 text-slate-300 hover:text-white'
              }`}
            >
              <div className={`p-3.5 rounded-lg mb-3.5 transition-all duration-300 ${
                isSnowflakeActive
                  ? 'bg-blue-500/20 text-blue-300'
                  : 'bg-slate-800 group-hover:bg-slate-700 text-slate-400 group-hover:text-slate-200'
              }`}>
                <Snowflake className={`h-6 w-6 ${isSnowflakeActive ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
              </div>
              <span className="font-sans font-medium text-sm tracking-wide mb-1">
                Trigger Snowflakes
              </span>
              <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest group-hover:text-slate-400 transition-colors">
                Down-Drift Cell
              </span>

              {isSnowflakeActive && (
                <div className="absolute bottom-1 right-2 flex items-center space-x-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-ping" />
                  <span className="font-mono text-[9px] text-blue-400/80 font-bold">ACTIVE</span>
                </div>
              )}
            </button>

            {/* BUTTON 2: BALLOONS */}
            <button
              id="action-btn-balloons"
              onClick={triggerBalloons}
              className={`group flex flex-col items-center justify-center p-6 rounded-xl border transition-all duration-300 relative cursor-pointer ${
                isBalloonActive
                  ? 'bg-indigo-950/20 border-indigo-500/50 shadow-lg shadow-indigo-500/10 scale-[0.99] text-indigo-200'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-800/70 text-slate-300 hover:text-white'
              }`}
            >
              <div className={`p-3.5 rounded-lg mb-3.5 transition-all duration-300 ${
                isBalloonActive
                  ? 'bg-indigo-500/20 text-indigo-300'
                  : 'bg-slate-800 group-hover:bg-slate-700 text-slate-400 group-hover:text-slate-200'
              }`}>
                <Sparkles className="h-6 w-6" />
              </div>
              <span className="font-sans font-medium text-sm tracking-wide mb-1">
                Trigger Balloons
              </span>
              <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest group-hover:text-slate-400 transition-colors">
                Floatation Uplift
              </span>

              {isBalloonActive && (
                <div className="absolute bottom-1 right-2 flex items-center space-x-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-ping" />
                  <span className="font-mono text-[9px] text-indigo-400/80 font-bold">ACTIVE</span>
                </div>
              )}
            </button>

          </div>

          {/* Simulation Diagnostics Console */}
          <div id="diagnostics-panel" className="bg-slate-950/70 border border-slate-800/50 rounded-xl p-4.5 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-900 pb-2.5 mb-2.5 text-slate-400 uppercase tracking-wider text-[10px]">
              <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-slate-500" /> SIMULATION METRICS</span>
              <span>TELEMETRY LIVE</span>
            </div>

            <div className="space-y-1.5 text-slate-300">
              
              {/* Snowflake telemetry line */}
              <div className="flex items-center justify-between">
                <span className="text-slate-500">PARAM.CELL_SNOW:</span>
                <span className={isSnowflakeActive ? 'text-blue-400 font-bold' : 'text-slate-400'}>
                  {isSnowflakeActive 
                    ? `GENERATING (remaining: ${(snowflakeTimeLeft / 1000).toFixed(2)}s)` 
                    : 'STANDBY'
                  }
                </span>
              </div>

              {/* Balloon telemetry line */}
              <div className="flex items-center justify-between">
                <span className="text-slate-500">PARAM.CELL_BALLOON:</span>
                <span className={isBalloonActive ? 'text-indigo-400 font-bold' : 'text-slate-400'}>
                  {isBalloonActive 
                    ? `GENERATING (remaining: ${(balloonTimeLeft / 1000).toFixed(2)}s)` 
                    : 'STANDBY'
                  }
                </span>
              </div>

              {/* Duration specification line */}
              <div className="flex items-center justify-between border-t border-slate-900 pt-2 mb-1">
                <span className="text-slate-500">BURST_INTERVAL:</span>
                <span className="text-slate-200">5.00 SECONDS</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">PARTICLE_SCALE:</span>
                <span className="text-slate-200">MEDIUM (FORMAL RATIO)</span>
              </div>
            </div>

          </div>

        </div>
      </main>

      {/* 5. Elegant Footer copyright bar */}
      <footer id="app-footer-bar" className="w-full relative z-20 border-t border-slate-900 bg-slate-950/50 px-6 py-4 flex items-center justify-between text-xs text-slate-500 font-sans">
        <div>
          <span>&copy; 2026 Aether Corporation.</span>
        </div>
        <div className="flex space-x-4">
          <span>Simulation Engine Active</span>
          <span>&bull;</span>
          <span>Strict Intention Enforced</span>
        </div>
      </footer>

    </div>
  );
}
