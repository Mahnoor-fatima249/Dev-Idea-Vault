import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { command } = await request.json();
    const cmd = (command || "").trim().toLowerCase();

    let output = "";
    let system = false;

    switch (cmd) {
      case "help":
        output = "Available Commands: help, skills, projects, matrix, status, clear, contact";
        break;
      case "skills":
        output = "Expertise: Python, FastAPI, Next.js, PostgreSQL, AI Workflows, Gradio, Git & GitHub.";
        break;
      case "projects":
        output = "Synced live via GitHub REST API (Mahnoor Fatima repositories).";
        break;
      case "matrix":
        output = "WAKE UP, NEO... THE MATRIX HAS YOU. [SYSTEM OVERRIDE SUCCESSFUL]";
        system = true;
        break;
      case "status":
        output = "System Status: Vercel Edge active. PostgreSQL clustered. Latency: 12ms.";
        break;
      case "contact":
        output = "Switch to the Contact tab to send a direct message.";
        break;
      default:
        output = `Command not found: '${cmd}'. Type 'help' for instructions.`;
    }

    return NextResponse.json({ output, system });
  } catch (error) {
    return NextResponse.json({ output: "Execution error on server.", system: true }, { status: 500 });
  }
}