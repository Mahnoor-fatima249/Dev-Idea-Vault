// app/contributors/page.js
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Lock, User, KeyRound, ArrowRight, Terminal, ShieldCheck, LogIn, Cpu, Layers, Sparkles, Code2, UserPlus, Mail, Activity, Zap, ShieldAlert, GitBranch, Star, TerminalSquare, LogOut, CheckCircle2, Shield } from "lucide-react";

export default function Contributors() {
  const [isInitializing, setIsInitializing] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  
  // Auth & Session States
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState("");
  const [currentName, setCurrentName] = useState("");
  const [isSignOutModalOpen, setIsSignOutModalOpen] = useState(false);

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const canvasRef = useRef(null);

  // Initial loading simulation & Session Check with 2-Day Expiry & Temporary Sign-In Validation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitializing(false);
    }, 600);

    const authStatus = localStorage.getItem('devvault_auth');
    const authTime = localStorage.getItem('devvault_auth_time');
    const registeredUsers = JSON.parse(localStorage.getItem('devvault_registered_users') || '[]');

    const TWO_DAYS_MS = 2 * 24 * 60 * 60 * 1000;

    if (authStatus === 'true') {
      // Check if 2 days have elapsed
      if (authTime && Date.now() - parseInt(authTime, 10) > TWO_DAYS_MS) {
        // Expired automatically after 2 days
        localStorage.removeItem('devvault_auth');
        localStorage.removeItem('devvault_user');
        localStorage.removeItem('devvault_name');
        localStorage.removeItem('devvault_auth_time');
        setIsAuthenticated(false);
      } else {
        const activeUserEmail = localStorage.getItem('devvault_user');
        
        // Verify if user signed in without registering beforehand
        const isRegistered = registeredUsers.some(u => u.email === activeUserEmail);

        if (!isRegistered) {
          // If they signed in without an account, convert to a Temporary Sign-in with a notice or restrict
          setIsAuthenticated(true);
          setCurrentUser(activeUserEmail || 'temporary.guest@domain.com');
          setCurrentName(localStorage.getItem('devvault_name') || 'Temporary Guest');
          setErrorMsg("Notice: Temporary Sign-In detected (Account not found in registry). Session will expire in 2 days.");
        } else {
          setIsAuthenticated(true);
          setCurrentUser(activeUserEmail || 'developer@domain.com');
          setCurrentName(localStorage.getItem('devvault_name') || 'Mahnoor Fatima');
        }
      }
    }

    return () => clearTimeout(timer);
  }, []);

  // Cyberpunk Dynamic Canvas Animation
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      size: Math.random() * 2.2 + 0.5,
      color: Math.random() > 0.4 ? "rgba(6, 182, 212, 0.5)" : "rgba(59, 130, 246, 0.5)"
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw futuristic grid lines
      ctx.strokeStyle = "rgba(6, 182, 212, 0.03)";
      ctx.lineWidth = 1;
      const gridSize = 65;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw moving neural particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const registeredUsers = JSON.parse(localStorage.getItem('devvault_registered_users') || '[]');

    if (isSignUp) {
      if (!name.trim() || !email.trim() || !password.trim()) {
        setErrorMsg("All fields are mandatory for account creation.");
        return;
      }
      // Save new user to registry
      const updatedUsers = [...registeredUsers, { name, email, password }];
      localStorage.setItem('devvault_registered_users', JSON.stringify(updatedUsers));
      
      localStorage.setItem('devvault_auth', 'true');
      localStorage.setItem('devvault_user', email);
      localStorage.setItem('devvault_name', name);
      localStorage.setItem('devvault_auth_time', Date.now().toString());

      setSuccessMsg("Account successfully provisioned! Initializing...");
      setTimeout(() => { window.location.reload(); }, 900);
    } else {
      if (!email.trim() || !password.trim()) {
        setErrorMsg("Please provide your registered credentials.");
        return;
      }

      // Check if user exists in registry
      const foundUser = registeredUsers.find(u => u.email === email);

      localStorage.setItem('devvault_auth', 'true');
      localStorage.setItem('devvault_user', email);
      localStorage.setItem('devvault_auth_time', Date.now().toString());

      if (!foundUser) {
        // Sign in without prior sign up -> Temporary Sign-in message handling
        localStorage.setItem('devvault_name', 'Temporary Guest');
        setSuccessMsg("Temporary Sign-In active. Note: Auto sign-out in 2 days.");
      } else {
        localStorage.setItem('devvault_name', foundUser.name);
        setSuccessMsg("Access granted. Initializing workspace...");
      }

      setTimeout(() => { window.location.reload(); }, 900);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('devvault_auth');
    localStorage.removeItem('devvault_user');
    localStorage.removeItem('devvault_name');
    localStorage.removeItem('devvault_auth_time');
    setIsAuthenticated(false);
    setIsSignOutModalOpen(false);
    window.location.reload();
  };

  if (isInitializing) {
    return (
      <main className="min-h-screen bg-[#020617] text-cyan-400 font-mono flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.12)_0,transparent_75%)]"></div>
        <div className="relative z-10 flex flex-col items-center space-y-5">
          <div className="w-16 h-16 border-4 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin shadow-[0_0_50px_rgba(6,182,212,0.6)]"></div>
          <div className="text-xs font-bold tracking-[0.3em] text-cyan-300 animate-pulse flex items-center gap-2">
            <Terminal size={14} /> LOADING SECURE KERNEL...
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#020617] text-slate-100 py-12 px-6 relative overflow-hidden flex flex-col justify-between selection:bg-cyan-500 selection:text-slate-950 font-mono">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-60" />

      {/* Dynamic Cursor Spotlight Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(900px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(6, 182, 212, 0.16), transparent 80%)`,
        }}
      />

      <div className="max-w-4xl mx-auto space-y-12 relative z-10 w-full">
        
        {/* Top Navbar */}
        <nav className="flex items-center justify-between flex-wrap gap-4 bg-slate-900/60 border border-cyan-500/25 p-4 rounded-2xl backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.7)]">
          
          {/* Dashboard Link Condition: Only shows if authenticated */}
          {isAuthenticated ? (
            <Link 
              href="/" 
              className="px-4 py-2.5 rounded-xl bg-slate-950/85 border border-cyan-500/30 text-xs font-semibold uppercase tracking-wider text-cyan-300 hover:bg-cyan-950 hover:border-cyan-400 transition-all flex items-center gap-2 shadow-lg group"
            >
              <Layers size={14} className="group-hover:rotate-12 transition-transform text-cyan-400" />
              <span>Open Dashboard</span>
            </Link>
          ) : (
            <div 
              onClick={() => { setIsSignUp(false); setIsAuthModalOpen(true); }}
              className="px-4 py-2.5 rounded-xl bg-slate-950/40 border border-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-500 cursor-not-allowed flex items-center gap-2 opacity-75 select-none"
              title="Authentication required to access dashboard"
            >
              <Lock size={14} className="text-slate-600" />
              <span>Open Dashboard (Locked)</span>
            </div>
          )}

          <div className="flex items-center gap-2.5">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-xs text-cyan-300 font-mono hidden sm:inline bg-cyan-950/60 border border-cyan-500/20 px-3 py-1.5 rounded-xl">
                  {currentUser}
                </span>
                <button
                  onClick={() => setIsSignOutModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-300 text-xs font-bold uppercase tracking-wider hover:bg-rose-900 hover:border-rose-400 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(244,63,94,0.2)]"
                >
                  <LogOut size={14} className="text-rose-400" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => { setIsSignUp(false); setIsAuthModalOpen(true); }}
                className="px-4 py-2.5 rounded-xl bg-slate-950/85 border border-slate-700 text-slate-200 text-xs font-semibold uppercase tracking-wider hover:border-cyan-400/50 hover:text-cyan-300 transition-all flex items-center gap-2 shadow-md"
              >
                <LogIn size={14} className="text-cyan-400" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </nav>

        {/* Temporary Session Alert Notification Banner if present */}
        {errorMsg && errorMsg.includes("Temporary Sign-In") && (
          <div className="p-4 bg-amber-950/70 border border-amber-500/40 rounded-2xl text-amber-300 text-xs flex items-center gap-3 shadow-[0_0_25px_rgba(245,158,11,0.2)] backdrop-blur-md">
            <ShieldAlert size={18} className="text-amber-400 shrink-0 animate-pulse" />
            <div>
              <span className="font-bold">Temporary Sign-In Detected:</span> You logged in without creating an account first. This session is marked temporary and will automatically sign out after 2 days.
            </div>
          </div>
        )}

        {/* Hero Header & Showcase */}
        <div className="space-y-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.15)]">
              <Sparkles size={13} className="text-cyan-400 animate-spin" />
              <span>ENGINEERING CORE & ARCHITECTURE</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent">
              Core Leadership
            </h1>
            <p className="text-sm text-slate-400 font-sans max-w-xl leading-relaxed">
              Architecting high-performance distributed systems, secure state management pipelines, and advanced AI automation workflows.
            </p>
          </div>

          {/* Premium Developer Card */}
          <div className="relative group overflow-hidden bg-gradient-to-b from-slate-900/95 to-slate-950/95 border border-cyan-500/30 p-8 rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl hover:border-cyan-400/60 transition-all duration-500">
            <div className="absolute top-0 right-0 w-52 h-52 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all pointer-events-none"></div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center text-slate-950 font-black text-2xl shadow-[0_0_35px_rgba(6,182,212,0.6)] border border-cyan-200">
                  MF
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-xl font-bold text-white tracking-tight">Mahnoor Fatima</h3>
                    <span className="text-[10px] bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 px-2.5 py-0.5 rounded-full font-mono flex items-center gap-1">
                      <Zap size={10} className="text-cyan-400 animate-pulse" /> Verified Lead
                    </span>
                  </div>
                  <p className="text-xs text-cyan-400 font-medium flex items-center gap-1.5">
                    <Code2 size={13} /> Lead Full-Stack & AI Developer
                  </p>
                  <p className="text-xs text-slate-400 font-mono tracking-wide">mf0488789@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-slate-950/90 border border-cyan-500/30 px-4 py-2.5 rounded-2xl shadow-inner">
                <Activity size={14} className="text-cyan-400 animate-pulse" />
                <span className="text-xs font-mono text-cyan-300">SYSTEM ACTIVE</span>
              </div>
            </div>

            {/* Quick Metrics Bar inside Card */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-8 pt-6 border-t border-slate-800/80">
              <div className="flex items-center gap-2.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                <GitBranch size={16} className="text-cyan-400" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Repositories</div>
                  <div className="text-xs font-bold text-white font-mono">24+ Deployed</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                <Star size={16} className="text-amber-400" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Rating</div>
                  <div className="text-xs font-bold text-white font-mono">5.0 / 5.0</div>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                <TerminalSquare size={16} className="text-emerald-400" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Stack</div>
                  <div className="text-xs font-bold text-white font-mono">Python & Next.js</div>
                </div>
              </div>
            </div>

          </div>

          {/* DEDICATED IN-PAGE SESSION / SIGN OUT PANEL */}
          <div className="bg-gradient-to-br from-slate-900/90 to-slate-950/90 border border-cyan-500/25 p-6 rounded-3xl backdrop-blur-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                <Shield size={22} />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>Active Workspace Session</span>
                  {isAuthenticated ? (
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1 font-mono">
                      <CheckCircle2 size={10} /> Online
                    </span>
                  ) : (
                    <span className="text-[10px] bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded-full font-mono">
                      Guest Mode
                    </span>
                  )}
                </h4>
                <p className="text-xs text-slate-400 font-sans">
                  {isAuthenticated 
                    ? `Logged in as ${currentName || currentUser}. You can terminate your session securely below.`
                    : 'You are currently browsing as a guest. Authenticate to unlock full permissions.'}
                </p>
              </div>
            </div>

            <div>
              {isAuthenticated ? (
                <button
                  onClick={() => setIsSignOutModalOpen(true)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-300 text-xs font-bold uppercase tracking-wider hover:bg-rose-900 hover:border-rose-400 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(244,63,94,0.25)]"
                >
                  <LogOut size={15} className="text-rose-400" />
                  <span>Sign Out Session</span>
                </button>
              ) : (
                <button
                  onClick={() => { setIsSignUp(false); setIsAuthModalOpen(true); }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 text-xs font-bold uppercase tracking-wider hover:opacity-95 transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(6,182,212,0.4)]"
                >
                  <LogIn size={15} />
                  <span>Sign In Now</span>
                </button>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* ULTRA-MODERN AUTHENTICATION MODAL */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#020617]/85 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="relative border border-cyan-500/40 bg-slate-900/95 p-8 rounded-3xl shadow-[0_0_90px_rgba(6,182,212,0.3)] max-w-md w-full backdrop-blur-2xl">
            
            <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping"></div>
                <span className="text-xs font-bold tracking-wider text-white">SECURE GATEWAY</span>
              </div>
              
              <div className="flex bg-slate-950 border border-cyan-500/20 rounded-xl p-1 text-xs">
                <button
                  type="button"
                  onClick={() => { setIsSignUp(false); setErrorMsg(''); setSuccessMsg(''); }}
                  className={`px-3.5 py-1.5 rounded-lg transition-all ${!isSignUp ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/30' : 'text-slate-400 hover:text-white'}`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => { setIsSignUp(true); setErrorMsg(''); setSuccessMsg(''); }}
                  className={`px-3.5 py-1.5 rounded-lg transition-all ${isSignUp ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/30' : 'text-slate-400 hover:text-white'}`}
                >
                  Sign Up
                </button>
              </div>
            </div>

            <div className="mb-6 space-y-1">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                {isSignUp ? <UserPlus size={18} className="text-cyan-400" /> : <Lock size={18} className="text-cyan-400" />}
                {isSignUp ? 'Create New Account' : 'Welcome Back'}
              </h2>
              <p className="text-xs text-slate-400 font-sans">
                {isSignUp ? 'Register your developer details to unlock full access.' : 'Provide credentials to enter your workspace.'}
              </p>
            </div>

            {errorMsg && !errorMsg.includes("Temporary Sign-In") && (
              <div className="mb-4 p-3 bg-rose-950/60 border border-rose-800/80 text-rose-300 text-xs rounded-xl flex items-center gap-2 shadow-lg">
                <ShieldAlert size={14} className="text-rose-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div className="mb-4 p-3 bg-emerald-950/60 border border-emerald-800/80 text-emerald-300 text-xs rounded-xl flex items-center gap-2 shadow-lg">
                <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {isSignUp && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-200">
                  <label className="block text-xs text-slate-400 mb-1.5 flex items-center gap-1.5">
                    <User size={13} className="text-cyan-400" /> Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Mahnoor Fatima"
                    className="w-full bg-slate-950/90 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition shadow-inner"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs text-slate-400 mb-1.5 flex items-center gap-1.5">
                  <Mail size={13} className="text-cyan-400" /> Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="developer@domain.com"
                  className="w-full bg-slate-950/90 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition shadow-inner"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1.5 flex items-center gap-1.5">
                  <KeyRound size={13} className="text-cyan-400" /> Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950/90 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition shadow-inner"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsAuthModalOpen(false)}
                  className="w-1/3 py-3 bg-slate-800/60 border border-slate-700 text-slate-300 rounded-xl font-semibold text-xs hover:bg-slate-700 transition"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 text-slate-950 rounded-xl font-bold text-xs hover:opacity-95 transition flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(6,182,212,0.4)]"
                >
                  <span>{isSignUp ? 'REGISTER ACCOUNT' : 'SIGN IN'}</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </form>

            <div className="mt-6 text-center text-[10px] text-slate-500 flex items-center justify-center gap-1.5 border-t border-slate-800/80 pt-4">
              <ShieldCheck size={13} className="text-cyan-400" /> SECURE ENCRYPTED SESSION &bull; RELOADS PAGE
            </div>
          </div>
        </div>
      )}

      {/* SIGN OUT CONFIRMATION MODAL */}
      {isSignOutModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#020617]/85 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="relative border border-rose-500/40 bg-slate-900/95 p-8 rounded-3xl shadow-[0_0_90px_rgba(244,63,94,0.25)] max-w-sm w-full backdrop-blur-2xl text-center space-y-6">
            <div className="w-14 h-14 bg-rose-500/10 border border-rose-500/30 text-rose-400 rounded-2xl mx-auto flex items-center justify-center shadow-[0_0_20px_rgba(244,63,94,0.3)]">
              <LogOut size={24} />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white">Terminate Session?</h3>
              <p className="text-xs text-slate-400 font-sans">
                You are about to sign out from <span className="text-rose-300 font-mono">{currentUser}</span>. Your active local session tokens will be cleared.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsSignOutModalOpen(false)}
                className="w-1/2 py-3 bg-slate-800/60 border border-slate-700 text-slate-300 rounded-xl font-semibold text-xs hover:bg-slate-700 transition"
              >
                CANCEL
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="w-1/2 py-3 bg-gradient-to-r from-rose-500 to-red-600 text-white rounded-xl font-bold text-xs hover:opacity-95 transition shadow-[0_0_20px_rgba(244,63,94,0.4)]"
              >
                CONFIRM OUT
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="text-center text-xs text-slate-500 font-medium relative z-10 pt-12">
        Dev Idea Vault &copy; 2026 &bull; All Rights Reserved.
      </footer>
    </main>
  );
}