import { NextResponse } from "next/server";

// In-memory array ya database connection (jo aap use kar rahe hain)
let ideasList = [
  { id: 1, text: "[AI & ML] Asynchronous FastAPI streaming pipeline", votes: 12 },
  { id: 2, text: "[Full-Stack] Next.js multi-vendor marketplace platform", votes: 8 }
];

// GET Method (Ideas fetch karne ke liye)
export async function GET() {
  return NextResponse.json(ideasList);
}

// POST Method (Nayi idea publish karne ke liye)
export async function POST(request) {
  try {
    const body = await request.json();
    const newIdea = {
      id: Date.now(),
      text: body.text || "Untitled Idea",
      votes: 1
    };
    ideasList.unshift(newIdea);
    return NextResponse.json(newIdea, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create idea" }, { status: 500 });
  }
}

// PUT Method (Upvote ke liye)
export async function PUT(request) {
  try {
    const { id } = await request.json();
    ideasList = ideasList.map((item) => 
      item.id === id ? { ...item, votes: item.votes + 1 } : item
    );
    const updated = ideasList.find((item) => item.id === id);
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update vote" }, { status: 500 });
  }
}