'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Timer, 
  LogOut, 
  Gavel, 
  Info, 
  User, 
  Bot, 
  Send, 
  AlertTriangle,
  ChevronLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ArenaPage() {
  const [message, setMessage] = useState('');
  const [timeLeft, setTimeLeft] = useState(165); // 02:45 in seconds
  const scrollRef = useRef<HTMLDivElement>(null);

  const messages = [
    { 
      id: 1, 
      sender: 'You', 
      text: 'School uniforms promote equality by reducing peer pressure related to expensive clothing and fashion trends.', 
      time: '10:14 AM',
      side: 'left'
    },
    { 
      id: 2, 
      sender: 'Opponent', 
      text: 'While uniforms might promote equality, they also restrict individual expression, which is crucial for psychological development.', 
      time: '10:14 AM',
      side: 'right'
    },
    { 
      id: 3, 
      sender: 'You', 
      text: 'Additionally, they help students focus on academics rather than social status displays.', 
      time: '10:15 AM',
      side: 'left'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-screen flex flex-col bg-[#f5f6f8] overflow-hidden">
      {/* Top Header */}
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 shrink-0 z-10">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <ChevronLeft size={20} />
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center size-10 bg-[#256af4]/10 rounded-xl text-[#256af4]">
              <MessageSquareIcon />
            </div>
            <div>
              <h2 className="text-lg font-black leading-tight tracking-tight text-slate-900">Debate Arena</h2>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Educational Mode</p>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3 bg-slate-100 px-6 py-2 rounded-full border border-slate-200">
          <Timer size={18} className="text-[#256af4]" />
          <span className="text-sm font-black tabular-nums text-slate-900">Time Remaining: {formatTime(timeLeft)}</span>
        </div>

        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard"
            className="flex items-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 px-5 py-2.5 rounded-xl text-xs font-black transition-all"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Exit Debate</span>
          </Link>
          <div className="size-10 rounded-full border-2 border-[#256af4] bg-slate-100 overflow-hidden relative">
            <Image src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="User" fill className="object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="hidden lg:flex w-80 flex-col border-r border-slate-200 bg-white p-6 shrink-0 overflow-y-auto">
          <div className="mb-10">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
              <Info size={14} /> Topic Info
            </h3>
            <div className="p-5 bg-[#256af4]/5 rounded-2xl border border-[#256af4]/10">
              <p className="text-sm font-bold text-slate-800 leading-relaxed">Should uniforms be mandatory in schools?</p>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
              <Gavel size={14} /> Debate Rules
            </h3>
            <ul className="space-y-4">
              {[
                "Respect your opponent at all times.",
                "Support arguments with factual evidence.",
                "Adhere to the time limits per turn."
              ].map((rule, i) => (
                <li key={i} className="flex gap-3 text-xs leading-relaxed text-slate-600 font-medium">
                  <span className="text-[#256af4] font-black">{i + 1}.</span>
                  {rule}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Participants</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="size-10 rounded-full bg-[#256af4]/20 flex items-center justify-center text-[#256af4]">
                  <User size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-900">You (Pro)</p>
                  <p className="text-[10px] text-green-500 font-black uppercase tracking-widest">Online</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="size-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
                  <Bot size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-900">AI Mentor (Con)</p>
                  <p className="text-[10px] text-[#256af4] font-black uppercase tracking-widest animate-pulse">Typing...</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Debate Interface */}
        <div className="flex flex-1 flex-col min-w-0 bg-[#f5f6f8] overflow-hidden">
          <div className="flex flex-1 flex-col lg:flex-row overflow-hidden">
            {/* Left: Your Arguments */}
            <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-200 bg-white/50 min-h-0">
              <div className="p-3 bg-white flex items-center justify-between border-b border-slate-100 shrink-0">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Your Arguments</span>
                <span className="size-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></span>
              </div>
              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6">
                {messages.filter(m => m.side === 'left').map((msg) => (
                  <motion.div 
                    key={msg.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-[#256af4] text-white p-4 md:p-5 rounded-2xl rounded-tr-none max-w-[90%] ml-auto shadow-lg shadow-[#256af4]/10"
                  >
                    <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
                    <span className="text-[10px] opacity-70 mt-2 md:mt-3 block text-right font-bold">{msg.time}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Opponent Arguments */}
            <div className="flex-1 flex flex-col bg-slate-50/50 min-h-0">
              <div className="p-3 bg-white flex items-center justify-between border-b border-slate-100 shrink-0">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Opponent</span>
                <span className="size-2 rounded-full bg-[#256af4] animate-pulse shadow-[0_0_8px_rgba(37,106,244,0.5)]"></span>
              </div>
              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6">
                {messages.filter(m => m.side === 'right').map((msg) => (
                  <motion.div 
                    key={msg.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white text-slate-900 p-4 md:p-5 rounded-2xl rounded-tl-none border border-slate-200 max-w-[90%] shadow-sm"
                  >
                    <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
                    <span className="text-[10px] text-slate-400 mt-2 md:mt-3 block font-bold">{msg.time}</span>
                  </motion.div>
                ))}
                
                <div className="flex items-center gap-3 p-2">
                  <div className="flex gap-1">
                    <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0 }} className="size-1.5 bg-[#256af4]/40 rounded-full" />
                    <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }} className="size-1.5 bg-[#256af4]/40 rounded-full" />
                    <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }} className="size-1.5 bg-[#256af4]/40 rounded-full" />
                  </div>
                  <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">AI is crafting a rebuttal...</span>
                </div>
              </div>
            </div>
          </div>

          {/* Message Input */}
          <div className="p-4 md:p-6 bg-white border-t border-slate-200 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] shrink-0">
            <div className="max-w-4xl mx-auto">
              <div className="relative flex flex-col sm:flex-row items-stretch sm:items-end gap-3 md:gap-4">
                <div className="flex-1 relative">
                  <textarea 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-slate-50 border-slate-200 rounded-2xl px-4 md:px-6 py-3 md:py-4 text-sm font-medium focus:ring-2 focus:ring-[#256af4] focus:border-transparent outline-none resize-none pr-16 transition-all" 
                    placeholder="Type your argument..." 
                    rows={2}
                  />
                  <div className="absolute right-4 bottom-3 md:bottom-4 text-slate-400 text-[10px] font-black">
                    {message.length}/500
                  </div>
                </div>
                <button className="bg-[#256af4] hover:bg-[#256af4]/90 text-white rounded-2xl h-[50px] md:h-[60px] px-6 md:px-8 font-black flex items-center justify-center gap-3 transition-all shadow-lg shadow-[#256af4]/20 active:scale-95">
                  <span className="text-sm uppercase tracking-wider">Send</span>
                  <Send size={18} />
                </button>
              </div>
              <div className="mt-3 md:mt-4 flex items-center justify-center gap-2">
                <AlertTriangle size={12} className="text-amber-500" />
                <p className="text-[10px] text-slate-500 font-bold">Leaving now will result in an automatic loss.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function MessageSquareIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
