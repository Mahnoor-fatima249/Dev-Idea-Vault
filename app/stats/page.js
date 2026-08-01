// app/stats/page.js
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Stats() {
  const [totalIdeas, setTotalIdeas] = useState(0);
  const [totalVotes, setTotalVotes] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    fetch("/api/ideas")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setTotalIdeas(data.length);
          setTotalVotes(data.reduce((acc, item) => acc + item.votes, 0));
        }
      });
  }, []);

  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 py-16 px-6 relative overflow-hidden flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* Interactive Cursor Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(99, 102, 241, 0.15), transparent 80%)`,
        }}
      />

      <div className="max-w-3xl mx-auto space-y-10 relative z-10 w-full">
        <nav className="flex items-center justify-between">
          <Link href="/" className="text-xs font-semibold uppercase tracking-wider text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1.5">
            ← Back to Home Dashboard
          </Link>
          <span className="text-xs text-gray-500 font-mono">Live Telemetry</span>
        </nav>

        <div className="space-y-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-800/60 text-xs font-mono text-indigo-300 mb-3">
              📊 Real-time Metrics
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">System Telemetry & Stats</h1>
            <p className="text-sm text-gray-400 mt-1">Live aggregated insights across community submissions and peer engagements.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 pt-2">
            <div className="bg-gray-900/90 border border-gray-800/80 p-8 rounded-3xl shadow-xl flex flex-col justify-between space-y-4 backdrop-blur-sm group hover:border-indigo-500/40 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Published Ideas</span>
                <span className="w-8 h-8 rounded-xl bg-indigo-950 border border-indigo-800/60 flex items-center justify-center text-indigo-400 font-mono text-xs">📝</span>
              </div>
              <div>
                <p className="text-5xl font-extrabold text-indigo-400 tracking-tight">{totalIdeas}</p>
                <p className="text-xs text-gray-500 mt-2 font-medium">Total concepts registered in vault</p>
              </div>
            </div>

            <div className="bg-gray-900/90 border border-gray-800/80 p-8 rounded-3xl shadow-xl flex flex-col justify-between space-y-4 backdrop-blur-sm group hover:border-cyan-500/40 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Total Endorsements</span>
                <span className="w-8 h-8 rounded-xl bg-cyan-950 border border-cyan-800/60 flex items-center justify-center text-cyan-400 font-mono text-xs">🔥</span>
              </div>
              <div>
                <p className="text-5xl font-extrabold text-cyan-400 tracking-tight">{totalVotes}</p>
                <p className="text-xs text-gray-500 mt-2 font-medium">Community upvotes gathered</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="text-center text-xs text-gray-600 font-medium relative z-10 pt-10">
        Dev Idea Vault &copy; 2026 — All Rights Reserved.
      </footer>
    </main>
  );
}