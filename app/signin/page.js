'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Check karein ke user logged in hai ya nahi
    const auth = localStorage.getItem('devvault_auth');
    if (auth === 'true') {
      // Agar logged in hai toh dashboard par le jao (agar dashboard kisi aur route par hai)
      router.push('/dashboard'); 
    } else {
      // Warna seedha Sign In page par bhej do
      router.push('/signin');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-slate-950 text-cyan-400 font-mono flex items-center justify-center">
      <div className="animate-pulse">INITIALIZING DEVVAULT GATEWAY...</div>
    </div>
  );
}