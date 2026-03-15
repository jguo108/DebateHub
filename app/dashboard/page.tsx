'use client';

import React from 'react';
import Image from 'next/image';
import Sidebar from '@/components/Sidebar';
import { 
  Bot, 
  UserPlus, 
  Calendar, 
  CheckCircle2, 
  History, 
  Trophy,
  ArrowRight,
  Clock
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

import { useState } from 'react';
import ConfigureDebateModal from '@/components/ConfigureDebateModal';
import ScheduleFriendModal from '@/components/ScheduleFriendModal';

export default function DashboardPage() {
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isFriendModalOpen, setIsFriendModalOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#f5f6f8]">
      <Sidebar />
      
      <main className="flex-1 lg:ml-64 p-4 md:p-8">
        {/* Header Section */}
        <header className="mb-10 mt-12 lg:mt-0">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-slate-900 text-4xl font-black leading-tight tracking-tight mb-2"
          >
            Welcome back, Alex! 👋
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg font-medium"
          >
            Ready to win your next debate and earn some XP?
          </motion.p>
        </header>

        {/* Hero Action Section */}
        <section className="mb-12">
          <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-xl shadow-[#256af4]/5">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">What would you like to do today?</h3>
              <p className="text-slate-500">Choose your path to master the art of debate and level up.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <button 
                onClick={() => setIsAIModalOpen(true)}
                className="group"
              >
                <div className="h-full flex flex-col items-center gap-4 p-8 bg-[#256af4] text-white rounded-3xl shadow-xl shadow-[#256af4]/30 hover:scale-[1.02] transition-all">
                  <div className="size-16 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <Bot size={32} />
                  </div>
                  <div className="text-center">
                    <span className="block text-xl font-bold">Start AI Debate</span>
                    <span className="text-sm opacity-80">Practice with an AI Mentor</span>
                  </div>
                </div>
              </button>

              <button 
                onClick={() => setIsFriendModalOpen(true)}
                className="group"
              >
                <div className="h-full flex flex-col items-center gap-4 p-8 bg-white text-slate-900 border-2 border-slate-100 shadow-xl hover:border-[#256af4]/50 hover:scale-[1.02] transition-all rounded-3xl">
                  <div className="size-16 rounded-full bg-[#256af4]/5 flex items-center justify-center group-hover:bg-[#256af4]/10 transition-colors">
                    <UserPlus size={32} className="text-[#256af4]" />
                  </div>
                  <div className="text-center">
                    <span className="block text-xl font-bold">Challenge a Friend</span>
                    <span className="text-sm text-slate-500">1-on-1 competitive debate</span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-12 gap-8">
          {/* Left Column: Upcoming Debates */}
          <section className="col-span-12 lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">Upcoming Debates</h3>
              <button className="text-[#256af4] text-sm font-bold hover:underline">View All</button>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {/* New Styled Debate Card */}
              <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-6 items-center md:items-start">
                <div className="relative w-full md:w-48 h-32 rounded-2xl overflow-hidden flex-shrink-0">
                  <Image 
                    src="https://picsum.photos/seed/climate/400/300" 
                    alt="Climate Change" 
                    fill 
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 space-y-3 text-center md:text-left">
                  <span className="inline-block px-3 py-1 bg-[#256af4]/5 text-[#256af4] text-[10px] font-black uppercase tracking-widest rounded-lg">
                    Upcoming
                  </span>
                  <h4 className="text-2xl font-black text-slate-900 leading-tight">Climate Change Policy</h4>
                  <div className="flex items-center justify-center md:justify-start gap-2 text-slate-400 font-bold text-sm">
                    <span>Oct 24, 4:00 PM</span>
                    <span className="size-1 rounded-full bg-slate-300" />
                    <span>vs. AI Tutor</span>
                  </div>
                  <div className="pt-2">
                    <Link 
                      href="/arena"
                      className="inline-block px-8 py-3 bg-slate-50 hover:bg-slate-100 text-slate-900 rounded-2xl font-black text-sm transition-all active:scale-95"
                    >
                      Join Room
                    </Link>
                  </div>
                </div>
              </div>

              {/* Debate Card 2 (Updated to match style) */}
              <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-6 items-center md:items-start">
                <div className="relative w-full md:w-48 h-32 rounded-2xl overflow-hidden flex-shrink-0">
                  <Image 
                    src="https://picsum.photos/seed/plastic/400/300" 
                    alt="Environment" 
                    fill 
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 space-y-3 text-center md:text-left">
                  <span className="inline-block px-3 py-1 bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest rounded-lg">
                    Scheduled
                  </span>
                  <h4 className="text-2xl font-black text-slate-900 leading-tight">Banning Single-Use Plastics</h4>
                  <div className="flex items-center justify-center md:justify-start gap-2 text-slate-400 font-bold text-sm">
                    <span>Tomorrow, 10:30 AM</span>
                    <span className="size-1 rounded-full bg-slate-300" />
                    <span className="text-orange-500">vs. Jordan M.</span>
                  </div>
                  <div className="pt-2">
                    <button className="px-8 py-3 bg-slate-50 text-slate-300 rounded-2xl font-black text-sm cursor-not-allowed">
                      Waiting for Jordan
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Streak Card */}
            <div className="bg-[#256af4]/5 rounded-2xl p-8 border border-[#256af4]/10">
              <div className="flex items-center gap-6">
                <div className="size-16 rounded-full bg-[#256af4] flex items-center justify-center text-white shadow-lg shadow-[#256af4]/20">
                  <Trophy size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900">Debate Streak: 5 Days!</h4>
                  <p className="text-slate-600">You&apos;re on fire! Complete one more debate today to earn the &apos;Silver Tongue&apos; badge.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Right Column: Recent Activity */}
          <section className="col-span-12 lg:col-span-4 space-y-6">
            <h3 className="text-xl font-bold text-slate-900">Recent Activity</h3>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="divide-y divide-slate-100">
                {/* Activity 1 */}
                <div className="p-4 flex gap-4">
                  <div className="size-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600">
                    <UserPlus size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-900 leading-snug">
                      <span className="font-bold">Maya Rodriguez</span> sent you a friend request.
                    </p>
                    <div className="flex gap-2 mt-2">
                      <button className="px-3 py-1 bg-[#256af4] text-white text-xs font-bold rounded-lg">Accept</button>
                      <button className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg">Decline</button>
                    </div>
                  </div>
                </div>

                {/* Activity 2 */}
                <div className="p-4 flex gap-4">
                  <div className="size-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 text-green-600">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-900 leading-snug">
                      You <span className="text-green-600 font-bold uppercase">Won</span> the debate against <span className="font-bold">AI Bot</span>.
                    </p>
                    <p className="text-xs text-slate-500 mt-1">Topic: Video games in school</p>
                    <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-wider">+50 XP</p>
                  </div>
                </div>

                {/* Activity 3 */}
                <div className="p-4 flex gap-4">
                  <div className="size-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 text-orange-600">
                    <History size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-900 leading-snug">
                      Debate <span className="text-orange-600 font-bold uppercase">Lost</span> to <span className="font-bold">Sam K.</span>
                    </p>
                    <p className="text-xs text-slate-500 mt-1">Topic: School Uniforms</p>
                    <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-wider">+10 XP for effort</p>
                  </div>
                </div>
              </div>
              <button className="w-full py-4 text-center text-slate-500 text-sm font-bold hover:bg-slate-50 transition-colors">
                Clear Notifications
              </button>
            </div>
          </section>
        </div>
      </main>

      <ConfigureDebateModal 
        isOpen={isAIModalOpen} 
        onClose={() => setIsAIModalOpen(false)} 
      />

      <ScheduleFriendModal
        isOpen={isFriendModalOpen}
        onClose={() => setIsFriendModalOpen(false)}
      />
    </div>
  );
}
