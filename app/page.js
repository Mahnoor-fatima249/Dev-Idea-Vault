// app/page.js
"use client";

import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [currentTab, setCurrentTab] = useState("home");
  const [ideas, setIdeas] = useState([]);
  const [newIdea, setNewIdea] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // GitHub Real Integration State
  const [githubUsername, setGithubUsername] = useState("Mahnoor");
  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const [tempUsername, setTempUsername] = useState("Mahnoor");
  const [githubRepos, setGithubRepos] = useState([]);
  const [repoLoading, setRepoLoading] = useState(true);
  const [activeModalProject, setActiveModalProject] = useState(null);

  // Authentication Mock State
  const [userSession, setUserSession] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authEmail, setAuthEmail] = useState("");
  
  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactStatus, setContactStatus] = useState(null);

  // Terminal CLI State (Live Production Mode)
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalLogs, setTerminalLogs] = useState([
    { type: "system", text: "DevVault Terminal v3.0.4 [Live Production Mode]" },
    { type: "output", text: "Type 'help', 'matrix', 'skills', or click quick commands below." }
  ]);
  const terminalBottomRef = useRef(null);

  // Advanced AI Lab & Streaming States
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiEngine, setAiEngine] = useState("FastAPI Async Pipeline");
  const [aiTemperature, setAiTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(512);
  const [aiOutput, setAiOutput] = useState("");
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiHistory, setAiHistory] = useState([]);

 // Theme Accent State ("green" | "yellow" | "red")
  const [themeAccent, setThemeAccent] = useState("green");

  // Live Collaboration & Metrics States
  const [activePeers, setActivePeers] = useState(14);

  // Skills Matrix Filter State
  const [selectedSkillFilter, setSelectedSkillFilter] = useState("All");

  // Resume Modal State
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  // Chatbot State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Salam Mahnoor! Main aapka Advanced AI Dev Copilot hoon. Aaj kaunsa Python backend ya feature test karna hai?" }
  ]);
  
  const chatBottomRef = useRef(null);

  // 3D Canvas Background Reference
  const canvasRef = useRef(null);

  // 3D Animated Background Effect
  useEffect(() => {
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

    // Particles setup for 3D depth simulation
    const particlesCount = 60;
    const particles = [];

    for (let i = 0; i < particlesCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 2 + 0.5, // Depth factor
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        size: Math.random() * 2 + 1
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle 3D perspective grid lines based on mouse
      const centerX = width / 2;
      const centerY = height / 2;
      const mouseOffsetX = (mousePosition.x - centerX) * 0.02;
      const mouseOffsetY = (mousePosition.y - centerY) * 0.02;

      ctx.strokeStyle = "rgba(14, 165, 233, 0.03)";
      ctx.lineWidth = 1;

      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x + mouseOffsetX, 0);
        ctx.lineTo(x - mouseOffsetX, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y + mouseOffsetY);
        ctx.lineTo(width, y - mouseOffsetY);
        ctx.stroke();
      }

      // Update & Draw 3D Floating Particles
      particles.forEach((p) => {
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.fillStyle = `rgba(56, 189, 248, ${0.2 * p.z})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.z, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mousePosition]);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isChatOpen, isTyping]);

  useEffect(() => {
    terminalBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalLogs]);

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
        if (Array.isArray(data)) setIdeas(data);
      })
      .catch((err) => console.error("Error fetching ideas:", err));
  }, []);
  {/* INTERACTIVE SKILLS MATRIX */}
<section className="max-w-4xl mx-auto px-6 py-6 space-y-4">
  <div className="flex items-center justify-between px-1">
    <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono flex items-center gap-2">
      <span>⚡</span> Core Technical Stack & Skills
    </h2>
    <span className="text-[10px] font-mono text-gray-400">Click a skill to filter projects</span>
  </div>

  <div className="flex flex-wrap gap-2">
    {["All", "Python", "FastAPI", "JavaScript", "Next.js", "TypeScript"].map((skill) => (
      <button
        key={skill}
        onClick={() => {
          setSelectedSkillFilter(skill);
          triggerToast(`Filtered by ${skill}`);
        }}
        className={`px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer border ${
          selectedSkillFilter === skill
            ? "bg-emerald-500 border-emerald-400 text-gray-950 font-bold shadow-lg shadow-emerald-500/25"
            : "bg-gray-950/60 border-gray-800/80 text-gray-300 hover:text-white hover:border-emerald-500/40"
        }`}
      >
        {skill === "All" ? "🌐 All Stack" : `🔹 ${skill}`}
      </button>
    ))}
  </div>
</section>

{/* METRICS & ANALYTICS DASHBOARD */}
<section className="max-w-4xl mx-auto px-6 py-6">
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
    <div className="bg-gray-950/60 border border-cyan-950/80 hover:border-cyan-500/50 p-5 rounded-2xl backdrop-blur-xl text-center space-y-1 transition-all shadow-lg">
      <div className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">3+</div>
      <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">CGPA Progress</div>
    </div>
    <div className="bg-gray-950/60 border border-cyan-950/80 hover:border-cyan-500/50 p-5 rounded-2xl backdrop-blur-xl text-center space-y-1 transition-all shadow-lg">
      <div className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">15+</div>
      <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">GitHub Repos</div>
    </div>
    <div className="bg-gray-950/60 border border-cyan-950/80 hover:border-cyan-500/50 p-5 rounded-2xl backdrop-blur-xl text-center space-y-1 transition-all shadow-lg">
      <div className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">FastAPI</div>
      <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">Core Backend</div>
    </div>
    <div className="bg-gray-950/60 border border-cyan-950/80 hover:border-cyan-500/50 p-5 rounded-2xl backdrop-blur-xl text-center space-y-1 transition-all shadow-lg">
      <div className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">100%</div>
      <div className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">Python Dev</div>
    </div>
  </div>
</section>

{/* BACKGROUND SPOTLIGHT GLOW */}
<div
  className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
  style={{
    background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, ${
      themeAccent === "yellow" ? "rgba(251, 191, 36, 0.08)" :
      themeAccent === "red" ? "rgba(244, 63, 94, 0.08)" :
      "rgba(16, 185, 129, 0.08)"
    }, transparent 80%)`,
  }}
/>

{/* RESUME / CV MODAL */}
{isResumeModalOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn">
    <div className="bg-[#070b17] border border-emerald-500/40 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
      
      {/* Modal Header */}
      <div className="bg-emerald-950/80 px-6 py-4 border-b border-emerald-900/50 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-xs font-bold text-emerald-300 font-mono">Mahnoor Fatima - Professional CV</span>
        </div>
        <button
          onClick={() => setIsResumeModalOpen(false)}
          className="text-gray-400 hover:text-white text-xs font-mono bg-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-800/60 cursor-pointer"
        >
          ✕ Close
        </button>
      </div>

      {/* Modal Content */}
      <div className="p-6 overflow-y-auto space-y-6 text-xs font-mono text-gray-300">
        
        {/* Profile Summary */}
        <div className="space-y-2 bg-gray-900/40 border border-gray-800/80 p-4 rounded-2xl">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <span>👩‍💻</span> Profile Overview
          </h3>
          <p className="text-gray-400 leading-relaxed font-sans">
            Dedicated Python & Full-Stack AI Developer specializing in scalable backend systems, FastAPI microservices, and interactive web applications. Currently pursuing a Bachelor of Science in Information Technology (BSIT 6th Semester) at the Virtual University of Pakistan with a strong 3+ CGPA.
          </p>
        </div>

        {/* Education */}
        <div className="space-y-2 bg-gray-900/40 border border-gray-800/80 p-4 rounded-2xl">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <span>🎓</span> Education
          </h3>
          <div className="flex justify-between items-center text-gray-300">
            <span className="font-bold text-emerald-400">Bachelor of Science in Information Technology (BSIT)</span>
            <span className="text-[10px] text-gray-500">6th Semester</span>
          </div>
          <p className="text-gray-400">Virtual University of Pakistan &bull; CGPA: 3.0+</p>
        </div>

        {/* Core Expertise */}
        <div className="space-y-2 bg-gray-900/40 border border-gray-800/80 p-4 rounded-2xl">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <span>⚡</span> Technical Stack
          </h3>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {["Python", "FastAPI", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "REST APIs", "Git & GitHub", "AI Prompt Engineering"].map((skill) => (
              <span key={skill} className="px-2.5 py-1 rounded-lg bg-emerald-950/60 text-emerald-300 border border-emerald-900/80 text-[11px]">
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
      
      {/* Modal Footer */}
      <div className="p-4 bg-gray-950 border-t border-gray-800/80 flex items-center justify-between">
        <span className="text-[10px] text-gray-500 font-mono">Status: Available for opportunities</span>
        <button
          onClick={() => {
            triggerToast("📥 CV Download simulated successfully!");
            setIsResumeModalOpen(false);
          }}
          className="bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold px-5 py-2.5 rounded-xl text-xs font-mono cursor-pointer transition-all shadow-lg shadow-emerald-500/25"
        >
          Download PDF CV
        </button>
      </div>

    </div>
  </div>
)}
 // Fetch Real GitHub Repositories based on githubUsername
  useEffect(() => {
    setRepoLoading(true);
    const githubUsername = "Mahnoor-fatima249"; // Sirf username likhna hai, URL nahi!
    
    fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`)
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API rate limit or User not found");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setGithubRepos(data);
        } else {
          setGithubRepos([]);
        }
        setRepoLoading(false);
      })
      .catch((err) => {
        console.warn("Using fallback repositories due to API limit/error:", err);
        setGithubRepos([
          { id: 1, name: "ORMA-Browser-Extension", description: "Advanced browser productivity extension built with Next.js and web APIs.", html_url: "https://github.com/Mahnoor-fatima249", language: "JavaScript", stargazers_count: 14 },
          { id: 2, name: "FastAPI-AI-Engine", description: "Scalable asynchronous backend engine powered by Python and OpenAI workflows.", html_url: "https://github.com/Mahnoor-fatima249", language: "Python", stargazers_count: 28 },
          { id: 3, name: "Multi-Vendor-ECommerce", description: "Full-stack multi-vendor marketplace platform engineered during Teyzix internship.", html_url: "https://github.com/Mahnoor-fatima249", language: "TypeScript", stargazers_count: 19 }
        ]);
        setRepoLoading(false);
      });
  }, []);
  // Live CLI Backend Request Handler
  const handleTerminalCommand = async (cmdText) => {
    const cmd = (cmdText || terminalInput).trim().toLowerCase();
    if (!cmd) return;

    const newLogs = [...terminalLogs, { type: "user", text: `$ ${cmd}` }];

    if (cmd === "clear") {
      setTerminalLogs([{ type: "system", text: "DevVault Terminal v3.0.4 [Live Production Mode]" }]);
      setTerminalInput("");
      return;
    }

    setTerminalLogs(newLogs);
    setTerminalInput("");

    try {
      const res = await fetch("/api/terminal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: cmd }),
      });
      const data = await res.json();

      setTerminalLogs((prev) => [
        ...prev,
        { type: data.system ? "system" : "output", text: data.output }
      ]);
    } catch (err) {
      setTerminalLogs((prev) => [
        ...prev,
        { type: "system", text: "Error: Failed to communicate with live server endpoint." }
      ]);
    }
  };

  const streamAIResponse = (fullText) => {
    setIsGeneratingAI(true);
    setAiOutput("");
    let index = 0;

    const timer = setInterval(() => {
      if (index < fullText.length) {
        setAiOutput((prev) => prev + fullText.charAt(index));
        index++;
      } else {
        clearInterval(timer);
        setIsGeneratingAI(false);
        setAiHistory(prev => [{ prompt: aiPrompt, engine: aiEngine, time: new Date().toLocaleTimeString() }, ...prev.slice(0, 4)]);
        triggerToast("⚡ AI Inference Stream Completed!");
      }
    }, 10);
  };

  const handleAdvancedAIGenerate = (e) => {
    e.preventDefault();
    if (!aiPrompt.trim() || isGeneratingAI) return;

    const responseText = `// [STREAMING AI ENGINE: ${aiEngine.toUpperCase()}]
// Temperature: ${aiTemperature} | Max Tokens: ${maxTokens}
// Target Objective: "${aiPrompt}"

from fastapi import FastAPI, Depends, HTTPException, status
from pydantic import BaseModel
import asyncio

app = FastAPI(title="Mahnoor Production AI Lab", version="4.0")

class InferencePayload(BaseModel):
    query: str
    temperature: float = ${aiTemperature}

@app.post("/api/v1/execute-pipeline")
async def execute_pipeline(payload: InferencePayload):
    await asyncio.sleep(0.01)
    return {
        "status": "success",
        "engine": "${aiEngine}",
        "developer": "Mahnoor Fatima",
        "tokens_allocated": ${maxTokens},
        "response": "Asynchronous pipeline compiled & validated successfully."
    }`;

    streamAIResponse(responseText);
  };
{repoLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="bg-gray-900/20 border border-gray-800/40 p-5 rounded-2xl h-36 animate-pulse"></div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {githubRepos
                    .filter((repo) => {
                      if (selectedSkillFilter === "All") return true;
                      return (repo.language || "").toLowerCase() === selectedSkillFilter.toLowerCase();
                    })
                    .length === 0 ? (
                      <div className="col-span-3 text-center py-8 text-xs font-mono text-gray-500 bg-gray-950/40 border border-gray-800/40 rounded-2xl">
                        No repositories found matching "{selectedSkillFilter}". Try selecting "All".
                      </div>
                    ) : (
                      githubRepos
                        .filter((repo) => {
                          if (selectedSkillFilter === "All") return true;
                          return (repo.language || "").toLowerCase() === selectedSkillFilter.toLowerCase();
                        })
                        .map((repo) => (
                          <div
                            key={repo.id}
                            onClick={() => setActiveModalProject(repo)}
                            className="bg-gray-900/30 hover:bg-emerald-950/20 border border-gray-800/60 hover:border-emerald-500/50 p-5 rounded-2xl transition-all cursor-pointer shadow-lg flex flex-col justify-between group backdrop-blur-md"
                          >
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <h3 className="text-xs font-bold text-white font-mono group-hover:text-emerald-300 truncate">{repo.name}</h3>
                                <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-950/80 text-emerald-300 border border-emerald-800 font-mono">⭐ {repo.stargazers_count ?? 0}</span>
                              </div>
                              <p className="text-xs text-gray-400 line-clamp-2">{repo.description || "Production-ready software project."}</p>
                            </div>
                            <div className="pt-4 flex items-center justify-between text-[11px] text-gray-500 font-mono border-t border-gray-800/40 mt-3">
                              <span className="text-emerald-400 font-semibold">{repo.language || "Python"}</span>
                              <span className="text-emerald-400 group-hover:translate-x-1 transition-transform font-bold">Inspect &rarr;</span>
                            </div>
                          </div>
                        ))
                    )}
                </div>
              )}
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newIdea.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: `[${selectedCategory}] ${newIdea}` }),
      });
      if (res.ok) {
        const addedIdea = await res.json();
        setIdeas([addedIdea, ...ideas]);
        setNewIdea("");
        triggerToast("💡 Idea published to live community feed!");
      }
    } catch (error) {
      console.error("Failed to add idea", error);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (id) => {
    try {
      const res = await fetch("/api/ideas", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        const updated = await res.json();
        setIdeas(ideas.map((item) => (item.id === id ? updated : item)));
        triggerToast("🔥 Upvote recorded!");
      }
    } catch (error) {
      console.error("Failed to vote", error);
    }
  };

  const copySnippetCode = () => {
    const snippet = `from fastapi import FastAPI\n\napp = FastAPI(title="DevVault Engine")\n\n@app.get("/")\ndef health_check():\n    return {"status": "active", "developer": "Mahnoor Fatima"}`;
    navigator.clipboard.writeText(snippet);
    setCopiedSnippet(true);
    triggerToast("📋 FastAPI boilerplate copied to clipboard!");
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    setContactStatus("sending");
    setTimeout(() => {
      setContactStatus("success");
      setContactForm({ name: "", email: "", message: "" });
      triggerToast("📬 Direct message dispatched successfully!");
      setTimeout(() => setContactStatus(null), 4000);
    }, 1000);
  };

  const simulateTypewriter = (fullText) => {
    setIsTyping(false);
    let currentText = "";
    setMessages((prev) => [...prev, { sender: "ai", text: "" }]);
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        currentText += fullText.charAt(i);
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { sender: "ai", text: currentText };
          return updated;
        });
        i++;
      } else {
        clearInterval(interval);
      }
    }, 12);
  };

 const handleChatSend = (textToSend) => {
    const query = textToSend || chatInput;
    if (!query.trim()) return;
    setMessages((prev) => [...prev, { sender: "user", text: query }]);
    if (!textToSend) setChatInput("");
    setIsTyping(true);

    setTimeout(() => {
      let reply = "This feature will scale brilliantly with Next.js App Router and a modular Tailwind structure.";
      const lowerQ = query.toLowerCase().trim();

      if (["hi", "hello", "salam", "hey","hy", "assalam o alaikum", "good morning", "good evening"].some(g => lowerQ === g || lowerQ.startsWith(g + " "))) {
        reply = "Hello! 👋 I am your AI Dev Copilot. Tell me, what Python backend, FastAPI endpoint, or Next.js component would you like to test today?";
      } 
      else if (lowerQ.includes("python") || lowerQ.includes("ai") || lowerQ.includes("model")) {
        reply = "Python & AI Stack: FastAPI async backend and streaming SSE endpoints are optimal for real-time responses!";
      } 
      else if (lowerQ.includes("auth") || lowerQ.includes("login")) {
        reply = "You can easily set up secure GitHub / Google OAuth integration using NextAuth.js or Clerk.";
      }
      else if (lowerQ.includes("project") || lowerQ.includes("github") || lowerQ.includes("repo")) {
        reply = "You can head over to the live GitHub repositories section to inspect and explore all my repositories!";
      }

      simulateTypewriter(reply);
    }, 700);
  };

   
  const filteredIdeas = ideas.filter((item) => {
    const matchesSearch = item.text.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.text.includes(`[${selectedCategory}]`);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#04060c] text-gray-100 flex flex-col justify-between relative overflow-hidden selection:bg-cyan-500 selection:text-white">
      {/* 3D Interactive Background Canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" /> 
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(14, 165, 233, 0.1), transparent 80%)`,
        }}
      />

      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-cyan-950/90 border border-cyan-500/50 text-cyan-300 px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-xl text-xs font-mono animate-in slide-in-from-top-5 duration-200 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
          {toastMessage}
        </div>
      )}

      <div className="relative z-10">
        <header className="border-b border-cyan-950/40 bg-[#04060c]/85 backdrop-blur-2xl sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
            <span className="font-extrabold tracking-tight text-white flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse shadow-lg shadow-cyan-400/60"></span>
              DevVault <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-cyan-950/90 text-cyan-300 border border-cyan-800/80">ULTIMATE v4</span>
            </span>
            
            <nav className="hidden sm:flex gap-1 text-xs font-semibold uppercase tracking-wider">
              {["home", "ai-lab", "terminal", "about", "team", "contact"].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setCurrentTab(tab)}
                  className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer capitalize ${currentTab === tab ? "bg-cyan-500 text-gray-950 font-bold shadow-md shadow-cyan-500/30" : "text-gray-400 hover:text-cyan-300"}`}
                >
                  {tab === "ai-lab" ? "🤖 AI Lab" : tab === "terminal" ? "💻 CLI" : tab}
                </button>
              ))}
            </nav>

           <div className="flex items-center gap-3">
              {/* THEME ACCENT SWITCHER */}
              <div className="hidden md:flex items-center gap-1.5 bg-gray-950/60 border border-gray-800/80 px-2 py-1.5 rounded-xl">
                <button 
                  onClick={() => { setThemeAccent("cyan"); triggerToast("Switched to Cyan Theme"); }} 
                  className={`w-3.5 h-3.5 rounded-full bg-cyan-400 transition-transform ${themeAccent === "cyan" ? "scale-125 ring-2 ring-white/50" : "opacity-60 hover:opacity-100"}`}
                  title="Cyan Theme"
                />
                <button 
                  onClick={() => { setThemeAccent("emerald"); triggerToast("Switched to Emerald Theme"); }} 
                  className={`w-3.5 h-3.5 rounded-full bg-emerald-400 transition-transform ${themeAccent === "emerald" ? "scale-125 ring-2 ring-white/50" : "opacity-60 hover:opacity-100"}`}
                  title="Emerald Theme"
                />
                <button 
                  onClick={() => { setThemeAccent("violet"); triggerToast("Switched to Violet Theme"); }} 
                  className={`w-3.5 h-3.5 rounded-full bg-violet-400 transition-transform ${themeAccent === "violet" ? "scale-125 ring-2 ring-white/50" : "opacity-60 hover:opacity-100"}`}
                  title="Violet Theme"
                />
              </div>

              {userSession ? (
                <div className="flex items-center gap-2 bg-cyan-950/40 border border-cyan-500/30 px-3 py-1.5 rounded-xl text-xs font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span className="text-cyan-300">{userSession.name}</span>
                  <button onClick={() => { setUserSession(null); triggerToast("Logged out successfully"); }} className="text-gray-400 hover:text-white ml-2">Logout</button>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className={`font-bold px-4 py-2 rounded-xl text-xs transition-all shadow-lg cursor-pointer active:scale-95 ${
                    themeAccent === "emerald" ? "bg-emerald-500 hover:bg-emerald-400 text-gray-950 shadow-emerald-500/25" :
                    themeAccent === "violet" ? "bg-violet-500 hover:bg-violet-400 text-gray-950 shadow-violet-500/25" :
                    "bg-cyan-500 hover:bg-cyan-400 text-gray-950 shadow-cyan-500/25"
                  }`}
                >
                  Sign In / Auth
                </button>
              )}
            </div>
            
          </div>
        </header>

        {currentTab === "home" && (
          <>
            <section className="max-w-4xl mx-auto px-6 pt-16 pb-10 text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-800/50 text-xs text-cyan-300 font-mono shadow-xl backdrop-blur-md">
                ⚡ Next.js App Router &bull; Python FastAPI &bull; Real-time AI Incubator
              </div>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
                Where Great Tech Ideas <br />
                <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                  Come to Life & Validate.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Welcome to the ultimate open-source project incubator featuring real GitHub repository syncing and live streaming AI modules.
              </p>

              <div className="flex items-center justify-between bg-cyan-950/20 border border-cyan-500/30 max-w-lg mx-auto px-5 py-3 rounded-2xl backdrop-blur-md shadow-xl text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span className="text-cyan-300">{activePeers} active developers online</span>
                </div>
                <span className="text-[10px] text-gray-400 bg-black/40 px-2 py-1 rounded-lg border border-gray-800">GitHub REST API Active</span>
              </div>

              <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto pt-2">
                <div className="bg-gray-900/30 border border-gray-800/60 p-3.5 rounded-2xl text-center backdrop-blur-md shadow-lg">
                  <p className="text-xl font-black text-cyan-400 font-mono">{ideas.length}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5 font-semibold">Ideas</p>
                </div>
                <div className="bg-gray-900/30 border border-gray-800/60 p-3.5 rounded-2xl text-center backdrop-blur-md shadow-lg">
                  <p className="text-xl font-black text-teal-400 font-mono">{githubRepos.length}+</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5 font-semibold">Live Repos</p>
                </div>
                <div className="bg-gray-900/30 border border-gray-800/60 p-3.5 rounded-2xl text-center backdrop-blur-md shadow-lg">
                  <p className="text-xl font-black text-indigo-400 font-mono">100%</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-0.5 font-semibold">Serverless</p>
                </div>
              </div>
            </section>

            {/* REAL GITHUB REPOSITORIES SECTION */}
            <section className="max-w-4xl mx-auto px-6 py-8 space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-1 gap-3">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-2 font-mono">
                    <span>📂</span> Live GitHub Repositories ({githubUsername})
                  </h2>
                  <p className="text-[11px] text-gray-500 font-mono mt-0.5">Synced live via GitHub REST API</p>
                </div>

                {isEditingUsername ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={tempUsername}
                      onChange={(e) => setTempUsername(e.target.value)}
                      placeholder="GitHub username..."
                      className="bg-black/60 border border-cyan-500/50 rounded-xl px-3 py-1.5 text-xs text-white font-mono focus:outline-none"
                    />
                    <button
                      onClick={() => {
                        if (tempUsername.trim()) {
                          setGithubUsername(tempUsername.trim());
                          setIsEditingUsername(false);
                          triggerToast(`Switched GitHub profile to @${tempUsername.trim()}`);
                        }
                      }}
                      className="bg-cyan-500 text-gray-950 font-bold px-3 py-1.5 rounded-xl text-xs font-mono cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsEditingUsername(true)}
                    className="text-xs bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-800/60 px-3.5 py-1.5 rounded-xl font-mono transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>⚙️</span> Change GitHub User
                  </button>
                )}
              </div>

              {repoLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="bg-gray-900/20 border border-gray-800/40 p-5 rounded-2xl h-36 animate-pulse"></div>
                  ))}
                </div>
              ) : githubRepos.length === 0 ? (
                <div className="bg-gray-900/20 border border-gray-800/40 rounded-2xl p-8 text-center text-gray-400 text-xs font-mono">
                  No public repositories found for @{githubUsername}. Try changing the username.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {githubRepos.slice(0, 6).map((repo) => (
                    <div
                      key={repo.id}
                      onClick={() => setActiveModalProject(repo)}
                      className="bg-gray-900/30 hover:bg-cyan-950/20 border border-gray-800/60 hover:border-cyan-500/50 p-5 rounded-2xl transition-all duration-300 cursor-pointer shadow-lg flex flex-col justify-between group backdrop-blur-md"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-bold text-white font-mono group-hover:text-cyan-300 transition-colors truncate">
                            {repo.name}
                          </h3>
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-cyan-950/80 text-cyan-300 border border-cyan-800/50 font-mono">
                            ⭐ {repo.stargazers_count ?? 0}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                          {repo.description || "Production-ready software project engineered with clean architecture."}
                        </p>
                      </div>
                      <div className="pt-4 flex items-center justify-between text-[11px] text-gray-500 font-mono border-t border-gray-800/40 mt-3">
                        <span className="text-teal-400 font-semibold">{repo.language || "Python"}</span>
                        <span className="text-cyan-400 group-hover:translate-x-1 transition-transform font-bold">Inspect &rarr;</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="max-w-4xl mx-auto px-6 py-6">
              <div className="bg-gray-900/30 border border-cyan-500/20 p-6 rounded-3xl backdrop-blur-md shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-300 font-mono flex items-center gap-2">
                    <span>⚡</span> FastAPI Boilerplate Snippet Station
                  </span>
                  <button
                    onClick={copySnippetCode}
                    className="text-xs bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-bold px-3.5 py-1.5 rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1.5 active:scale-95"
                  >
                    {copiedSnippet ? "✅ Copied!" : "📋 Copy Code"}
                  </button>
                </div>
                <pre className="bg-black/60 border border-cyan-950/80 p-4 rounded-xl text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed shadow-inner">
{`from fastapi import FastAPI

app = FastAPI(title="DevVault Engine", version="3.0")

@app.get("/")
def health_check():
    return {"status": "active", "developer": "Mahnoor Fatima"}`}
                </pre>
              </div>
            </section>

            <section className="max-w-2xl mx-auto px-6 pb-20 space-y-6">
              <div className="flex gap-2 overflow-x-auto pb-1 text-xs font-medium scrollbar-none">
                {["All", "AI & ML", "Full-Stack", "Web3", "Tools"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap border ${
                      selectedCategory === cat
                        ? "bg-cyan-500 border-cyan-400 text-gray-950 font-bold shadow-lg shadow-cyan-500/25"
                        : "bg-gray-900/30 border-gray-800/60 text-gray-400 hover:text-white hover:bg-gray-900/60 backdrop-blur-sm"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="flex gap-3">
                <input
                  type="text"
                  value={newIdea}
                  onChange={(e) => setNewIdea(e.target.value)}
                  placeholder={`Drop your next ${selectedCategory !== "All" ? selectedCategory : ""} breakthrough idea...`}
                  className="flex-1 bg-gray-900/30 border border-gray-800/60 rounded-2xl px-5 py-4 text-sm text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-cyan-500 transition-all shadow-inner backdrop-blur-md"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-bold px-6 py-4 rounded-2xl text-sm transition-all shadow-lg shadow-cyan-500/25 disabled:opacity-50 cursor-pointer active:scale-95"
                >
                  {loading ? "Posting..." : "Publish Idea"}
                </button>
              </form>

              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="🔍 Search submitted ideas..."
                  className="w-full bg-gray-900/20 border border-gray-800/50 rounded-xl px-4 py-3 text-xs text-gray-200 placeholder:text-gray-500 focus:outline-none focus:border-cyan-500 transition-all backdrop-blur-md"
                />
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Live Community Feed ({filteredIdeas.length})
                  </h2>
                  <span className="text-xs text-gray-500 font-mono">Syncing via Vercel Edge</span>
                </div>

                {filteredIdeas.length === 0 ? (
                  <div className="bg-gray-900/20 border border-gray-800/40 rounded-3xl p-12 text-center space-y-3 backdrop-blur-md">
                    <p className="text-2xl">💡</p>
                    <p className="text-sm text-gray-400">No ideas found in this category. Be the first to launch one!</p>
                  </div>
                ) : (
                  filteredIdeas.map((item) => (
                    <div
                      key={item.id}
                      className="bg-gray-900/30 border border-gray-800/50 p-5 rounded-2xl flex items-center justify-between shadow-lg hover:border-cyan-500/40 transition-all duration-300 group backdrop-blur-md"
                    >
                      <p className="text-sm text-gray-200 flex-1 pr-4 leading-relaxed group-hover:text-white transition-colors">{item.text}</p>
                      <button
                        onClick={() => handleVote(item.id)}
                        className="text-xs bg-gray-950/40 hover:bg-cyan-950/60 text-cyan-300 border border-gray-800 px-4 py-2 rounded-xl font-mono flex items-center gap-1.5 transition-all shadow-sm cursor-pointer active:scale-95 backdrop-blur-sm"
                      >
                        🔥 {item.votes}
                      </button>
                    </div>
                  ))
                )}
              </div>
            </section>
          </>
        )}

        {currentTab === "ai-lab" && (
          <section className="max-w-3xl mx-auto px-6 py-16 space-y-8 animate-in fade-in duration-300">
            <div className="bg-gray-900/30 border border-cyan-500/30 p-8 rounded-3xl backdrop-blur-xl shadow-2xl space-y-6">
              <div className="flex items-center justify-between">
                <span className="inline-block px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-xs font-mono text-cyan-300">
                  ⚡ Real-Time Streaming AI Studio
                </span>
                <span className="text-xs text-emerald-400 font-mono flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  SSE Connected
                </span>
              </div>
              
              <h1 className="text-3xl font-extrabold text-white tracking-tight">AI Lab & Streaming Playground</h1>
              <p className="text-sm text-gray-300 leading-relaxed">
                Test prompt workflows with real-time typewriter response streaming powered by server-sent simulation.
              </p>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Select Execution Engine</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "FastAPI Async Pipeline",
                    "OpenAI GPT-4o Agent",
                    "Gradio Interactive UI",
                    "Streamlit Custom Agent"
                  ].map((eng) => (
                    <button
                      key={eng}
                      onClick={() => setAiEngine(eng)}
                      className={`p-3 rounded-xl text-xs font-mono text-left border transition-all cursor-pointer ${
                        aiEngine === eng
                          ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-lg shadow-cyan-500/10"
                          : "bg-gray-950/40 border-gray-800 text-gray-400 hover:border-gray-700"
                      }`}
                    >
                      {eng}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-2 bg-gray-950/50 p-4 rounded-2xl border border-gray-800/60">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-gray-400">Temperature</span>
                    <span className="text-cyan-400 font-bold">{aiTemperature}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={aiTemperature}
                    onChange={(e) => setAiTemperature(parseFloat(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
                <div className="space-y-2 bg-gray-950/50 p-4 rounded-2xl border border-gray-800/60">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-gray-400">Max Tokens</span>
                    <span className="text-teal-400 font-bold">{maxTokens}</span>
                  </div>
                  <input
                    type="range"
                    min="128"
                    max="2048"
                    step="128"
                    value={maxTokens}
                    onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                    className="w-full accent-teal-400 cursor-pointer"
                  />
                </div>
              </div>

              <form onSubmit={handleAdvancedAIGenerate} className="space-y-4 pt-2">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider font-mono">Enter Prompt or Code Objective</label>
                  <textarea
                    rows={3}
                    required
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    placeholder="e.g., Build an asynchronous Python streaming endpoint..."
                    className="w-full bg-gray-950 border border-gray-800 rounded-xl p-4 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-cyan-500 transition-all resize-none font-mono"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isGeneratingAI}
                  className="w-full bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-bold py-4 rounded-xl text-xs transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2 active:scale-95"
                >
                  {isGeneratingAI ? "Streaming Response..." : "⚡ Execute Streaming Inference"}
                </button>
              </form>

              {aiOutput && (
                <div className="space-y-2 pt-4 border-t border-gray-800">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-cyan-400 font-bold flex items-center gap-2">
                      💻 Live Stream Output {isGeneratingAI && <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>}
                    </span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(aiOutput);
                        triggerToast("📋 Output copied to clipboard!");
                      }}
                      className="text-[10px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2.5 py-1 rounded-lg font-mono hover:bg-cyan-500/30 cursor-pointer"
                    >
                      📋 Copy Output
                    </button>
                  </div>
                  <pre className="bg-black/70 border border-cyan-950 p-4 rounded-xl text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed shadow-inner">
                    {aiOutput}
                  </pre>
                </div>
              )}

              {aiHistory.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-gray-800">
                  <span className="text-xs font-bold uppercase tracking-wider text-gray-400 font-mono">Recent Executions</span>
                  <div className="space-y-2">
                    {aiHistory.map((item, idx) => (
                      <div key={idx} className="bg-gray-950/40 p-3 rounded-xl border border-gray-800 flex items-center justify-between text-xs font-mono">
                        <span className="text-gray-300 truncate max-w-xs">"{item.prompt}"</span>
                        <span className="text-cyan-400 text-[10px]">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {currentTab === "terminal" && (
          <section className="max-w-2xl mx-auto px-6 py-16 space-y-6 animate-in fade-in duration-300">
            <div className="bg-gray-950 border border-cyan-500/40 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl">
              <div className="bg-gray-900 px-5 py-3 border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block"></span>
                  <span className="text-xs font-mono text-gray-300 ml-2">mahnoor@devvault-cli ~ zsh</span>
                </div>
                <button
                  onClick={() => {
                    setTerminalLogs([{ type: "system", text: "DevVault Terminal v3.0.4 [Live Production Mode]" }]);
                    triggerToast("Terminal cleared");
                  }}
                  className="text-[10px] font-mono text-gray-400 hover:text-white bg-gray-800 px-2.5 py-1 rounded-lg"
                >
                  Clear Screen
                </button>
              </div>

              <div className="p-6 h-80 overflow-y-auto space-y-2 text-xs font-mono">
                {terminalLogs.map((log, idx) => (
                  <div key={idx} className={`${log.type === "user" ? "text-cyan-300 font-bold" : log.type === "system" ? "text-teal-400 font-bold" : "text-gray-300 pl-4"}`}>
                    {log.text}
                  </div>
                ))}
                <div ref={terminalBottomRef} />
              </div>

              <div className="p-4 bg-gray-900 border-t border-gray-800 flex gap-2">
                <span className="text-cyan-400 font-mono text-xs flex items-center">$</span>
                <input
                  type="text"
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleTerminalCommand()}
                  placeholder="Type 'help', 'matrix', 'skills'..."
                  className="flex-1 bg-transparent border-none text-xs text-white focus:outline-none font-mono"
                />
                <button
                  onClick={() => handleTerminalCommand()}
                  className="bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-bold px-4 py-1.5 rounded-xl text-xs font-mono cursor-pointer"
                >
                  Run
                </button>
              </div>
            </div>

            <div className="flex gap-2 justify-center flex-wrap">
              {["help", "skills", "projects", "matrix", "status", "contact"].map((c) => (
                <button
                  key={c}
                  onClick={() => handleTerminalCommand(c)}
                  className="text-xs font-mono bg-gray-900/60 hover:bg-cyan-950/60 text-cyan-300 border border-gray-800 px-3 py-1.5 rounded-xl cursor-pointer"
                >
                  &gt; {c}
                </button>
              ))}
            </div>
          </section>
        )}

        {currentTab === "about" && (
          <section className="max-w-2xl mx-auto px-6 py-20 space-y-8 animate-in fade-in duration-300">
            <div className="bg-gray-900/30 border border-gray-800/50 p-8 rounded-3xl backdrop-blur-xl shadow-2xl space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-xs font-mono text-cyan-300">
                📖 Platform & Expertise Overview
              </span>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">About Dev Idea Vault</h1>
              <p className="text-sm text-gray-300 leading-relaxed">
                Dev Idea Vault is built for full-stack and Python developers to pitch, validate, and collaborate on production-ready software concepts.
              </p>
              
              <div className="pt-4 border-t border-gray-800/60 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">Core Technical Skill Matrix</h3>
                <div className="space-y-3">
                  {[
                    { name: "Python, FastAPI & Backend Architecture", level: "95%" },
                    { name: "Full-Stack Web (Next.js, React, Tailwind)", level: "90%" },
                    { name: "AI Workflows, Prompt Engineering & Gradio", level: "92%" },
                    { name: "Database & Version Control (PostgreSQL, Git)", level: "88%" }
                  ].map((skill, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-cyan-400">{skill.level}</span>
                      </div>
                      <div className="w-full h-2 bg-gray-950 rounded-full overflow-hidden border border-gray-800">
                        <div className="h-full bg-gradient-to-r from-cyan-500 to-teal-400 rounded-full" style={{ width: skill.level }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {currentTab === "team" && (
          <section className="max-w-2xl mx-auto px-6 py-20 space-y-8 animate-in fade-in duration-300">
            <div className="bg-gray-900/30 border border-gray-800/50 p-8 rounded-3xl backdrop-blur-xl shadow-2xl text-center space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-xs font-mono text-cyan-300">
                👥 Core Engineering Team
              </span>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">Meet The Developer</h1>
              
              <div className="bg-cyan-950/20 border border-cyan-500/30 p-6 rounded-2xl space-y-3">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-teal-400 mx-auto flex items-center justify-center text-gray-950 font-black text-2xl shadow-lg">
                  MF
                </div>
                <h3 className="text-lg font-bold text-white font-mono">Mahnoor Fatima</h3>
                <p className="text-xs text-cyan-300 font-mono">Python & Full-Stack AI Developer</p>
                <p className="text-xs text-gray-400 leading-relaxed max-w-md mx-auto">
                  Specialized in building asynchronous backend pipelines, FastAPI engines, and high-performance serverless web applications.
                </p>
              </div>
            </div>
          </section>
        )}

        {currentTab === "contact" && (
          <section className="max-w-xl mx-auto px-6 py-20 space-y-8 animate-in fade-in duration-300">
            <div className="bg-gray-900/30 border border-gray-800/50 p-8 rounded-3xl backdrop-blur-xl shadow-2xl space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-xs font-mono text-cyan-300">
                📬 Get In Touch
              </span>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">Collaborate With Mahnoor</h1>
              <p className="text-sm text-gray-300 leading-relaxed">
                Have a project or backend architecture requirement? Send a message directly.
              </p>

              {contactStatus === "success" ? (
                <div className="bg-emerald-950/40 border border-emerald-500/50 p-6 rounded-2xl text-center space-y-2 font-mono">
                  <p className="text-emerald-400 font-bold">✅ Message Sent Successfully!</p>
                  <p className="text-xs text-gray-300">Thank you for reaching out. I will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-gray-400">Your Name</label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g., Alex Johnson"
                      className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-gray-400">Email Address</label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="e.g., alex@example.com"
                      className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-gray-400">Message</label>
                    <textarea
                      rows={4}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Discussing Python/FastAPI backend setup..."
                      className="w-full bg-gray-950 border border-gray-800 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-cyan-500 resize-none"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={contactStatus === "sending"}
                    className="w-full bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-bold py-3.5 rounded-xl text-xs transition-all shadow-lg cursor-pointer active:scale-95"
                  >
                    {contactStatus === "sending" ? "Sending Message..." : "Send Direct Message"}
                  </button>
                </form>
              )}
            </div>
          </section>
        )}
      </div>

      <div className="fixed bottom-6 right-6 z-50">
        {!isChatOpen ? (
          <button
            onClick={() => setIsChatOpen(true)}
            className="bg-gradient-to-tr from-cyan-500 to-teal-400 hover:from-cyan-400 hover:to-teal-300 text-gray-950 font-bold p-4 rounded-full shadow-2xl flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-105 active:scale-95 group"
          >
            <span className="text-xl">🤖</span>
            <span className="text-xs font-mono hidden sm:inline pr-1">Ask AI Copilot</span>
          </button>
        ) : (
          <div className="bg-[#070b17] border border-cyan-500/40 w-80 sm:w-96 rounded-3xl shadow-2xl flex flex-col h-[480px] overflow-hidden backdrop-blur-2xl animate-in slide-in-from-bottom-5 duration-300">
            <div className="bg-cyan-950/60 border-b border-cyan-900/50 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-xs font-bold text-cyan-300 font-mono">DevVault AI Copilot</span>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="text-gray-400 hover:text-white text-xs font-mono p-1 cursor-pointer"
              >
                ✕ Close
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs font-mono">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl leading-relaxed ${
                      m.sender === "user"
                        ? "bg-cyan-500 text-gray-950 font-bold rounded-br-sm"
                        : "bg-gray-900/80 border border-gray-800 text-gray-200 rounded-bl-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-900/80 border border-gray-800 p-3 rounded-2xl text-cyan-400 animate-pulse">
                    Thinking & generating code...
                  </div>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>

            <div className="p-3 bg-gray-950/80 border-t border-gray-800 flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleChatSend()}
                placeholder="Ask about FastAPI, Next.js..."
                className="flex-1 bg-gray-900 border border-gray-800 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
              />
              <button
                onClick={() => handleChatSend()}
                className="bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-bold px-4 py-2.5 rounded-xl text-xs transition-all cursor-pointer active:scale-95"
              >
                Send
              </button>
            </div>
          </div>
        )}
      </div>

      {isAuthModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-cyan-500/40 w-full max-w-md p-8 rounded-3xl shadow-2xl space-y-6 relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white text-xs font-mono cursor-pointer"
            >
              ✕
            </button>
            <div className="space-y-2">
              <span className="text-xs font-mono text-cyan-400 font-bold">🔐 Developer Portal</span>
              <h2 className="text-2xl font-black text-white">Sign In to DevVault</h2>
              <p className="text-xs text-gray-400">Access full idea submission privileges and GitHub project tracking.</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-gray-400">Email Address</label>
                <input
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="mahnoor@example.com"
                  className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                />
              </div>

              <button
                onClick={() => {
                  if (authEmail) {
                    setUserSession({ name: authEmail.split("@")[0] });
                    setIsAuthModalOpen(false);
                    setAuthEmail("");
                    triggerToast(`Welcome back, ${authEmail.split("@")[0]}!`);
                  }
                }}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-bold py-3.5 rounded-xl text-xs transition-all shadow-lg cursor-pointer active:scale-95"
              >
                Continue with Email
              </button>
            </div>
          </div>
        </div>
      )}

      {activeModalProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-cyan-500/40 w-full max-w-lg p-8 rounded-3xl shadow-2xl space-y-6 relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white text-xs font-mono cursor-pointer"
            >
              ✕
            </button>
            <div className="space-y-2">
              <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-cyan-950 text-cyan-300 border border-cyan-800">
                ⭐ {activeModalProject.stargazers_count ?? 0} Stars &bull; {activeModalProject.language || "Python"}
              </span>
              <h2 className="text-2xl font-black text-white font-mono">{activeModalProject.name}</h2>
              <p className="text-sm text-gray-300 leading-relaxed">{activeModalProject.description || "No description provided."}</p>
            </div>

            <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
              <a
                href={activeModalProject.html_url}
                target="_blank"
                rel="noreferrer"
                className="bg-cyan-500 hover:bg-cyan-400 text-gray-950 font-bold px-5 py-3 rounded-xl text-xs transition-all shadow-lg inline-flex items-center gap-2 cursor-pointer"
              >
                <span>📂</span> View Repository on GitHub
              </a>
              <button
                onClick={() => setActiveModalProject(null)}
                className="text-xs text-gray-400 hover:text-white font-mono cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-cyan-950/40 bg-[#04060c]/80 backdrop-blur-xl py-6 mt-20 relative z-10">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-mono gap-4">
          <p>&copy; 2026 Dev Idea Vault &bull; Engineered by Mahnoor Fatima</p>
          <div className="flex items-center gap-4">
            <span className="text-cyan-400">PostgreSQL Active</span>
            <span>&bull;</span>
            <span className="text-teal-400">Vercel Ready</span>
          </div>
        </div>
      </footer>
    </div>
  );
}