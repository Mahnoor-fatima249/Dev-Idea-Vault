// app/about/page.js
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function About() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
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
          <span className="text-xs text-gray-500 font-mono">System v2.4</span>
        </nav>

        <div className="bg-gray-900/90 border border-gray-800/80 p-8 sm:p-10 rounded-3xl shadow-2xl space-y-8 backdrop-blur-sm">
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-800/60 text-xs font-mono text-indigo-300">
              ⚡ Platform Overview
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">About Dev Idea Vault</h1>
            <p className="text-sm text-gray-300 leading-relaxed">
              Dev Idea Vault ek high-performance collaborative incubator workspace hai jahan developers apne software engineering concepts, tech stacks, aur revolutionary projects ke ideas submit karte hain. Iska clean dark gray aesthetic aur minimal UI developers ko distraction-free, high-focus environment provide karta hai.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-gray-800/80">
            <div className="bg-gray-950/60 border border-gray-800/60 p-5 rounded-2xl space-y-2">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500"></span> Serverless Sync
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">Powered by Vercel Edge networks ensuring lightning-fast global read/write response times.</p>
            </div>
            <div className="bg-gray-950/60 border border-gray-800/60 p-5 rounded-2xl space-y-2">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-500"></span> Modern Stack
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">Built using Next.js App Router, Tailwind CSS, and optimized component architectures.</p>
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