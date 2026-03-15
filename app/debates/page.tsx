'use client';

import React from 'react';
import Sidebar from '@/components/Sidebar';
import Image from 'next/image';
import { 
  Bot,
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  MoreHorizontal,
  ExternalLink
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function DebatesPage() {
  const scheduledDebates = [
    {
      id: 1,
      title: 'Climate Change Policy',
      time: 'Oct 24, 4:00 PM',
      opponent: 'AI Tutor',
      status: 'Upcoming',
      image: 'https://picsum.photos/seed/climate/800/600'
    },
    {
      id: 2,
      title: 'School Uniforms Pros/Cons',
      time: 'Oct 26, 3:30 PM',
      opponent: 'Sarah J.',
      status: 'Upcoming',
      image: 'https://picsum.photos/seed/school/800/600'
    }
  ];

  const completedDebates = [
    { id: 1, topic: 'Artificial Intelligence in Art', date: 'Oct 12, 2023', result: 'Win' },
    { id: 2, topic: 'Length of School Summer Break', date: 'Oct 05, 2023', result: 'Loss' },
    { id: 3, topic: 'Lowering Voting Age to 16', date: 'Sep 28, 2023', result: 'Win' }
  ];

  return (
    <div className="flex min-h-screen bg-[#f5f6f8]">
      <Sidebar />
      
      <main className="flex-1 lg:ml-64 p-4 md:p-8 max-w-6xl">
        <header className="mb-10 mt-12 lg:mt-0">
          <h2 className="text-slate-900 text-2xl md:text-3xl font-black tracking-tight mb-2">My Debates</h2>
          <p className="text-slate-500 font-medium">Manage your upcoming, pending, and past debate sessions.</p>
        </header>

        {/* Scheduled Debates */}
        <section className="mb-12">
          <h3 className="text-xl font-bold flex items-center gap-2 mb-6">
            <Calendar className="text-[#256af4]" size={24} />
            Scheduled Debates
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {scheduledDebates.map((debate) => (
              <motion.div 
                key={debate.id}
                whileHover={{ y: -4 }}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-5 items-start"
              >
                <div className="w-full sm:w-32 h-40 sm:h-24 relative rounded-xl overflow-hidden shrink-0">
                  <Image 
                    src={debate.image} 
                    alt={debate.title}
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#256af4] bg-[#256af4]/10 px-2 py-0.5 rounded mb-2 inline-block">
                    {debate.status}
                  </span>
                  <h4 className="font-bold text-lg leading-tight mb-1 text-slate-900">{debate.title}</h4>
                  <p className="text-sm text-slate-500 mb-4">{debate.time} • vs. {debate.opponent}</p>
                  <button className="w-full sm:w-auto bg-slate-100 text-slate-900 px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-200 transition-colors">
                    {debate.opponent.includes('AI') ? 'Join Room' : 'Prepare'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pending Invitations */}
        <section className="mb-12">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Clock className="text-amber-500" size={24} />
            Pending Invitations
          </h3>
          <div className="space-y-4">
            {/* Invitation 1 */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-sm gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center relative overflow-hidden shrink-0">
                  <Image 
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Leo" 
                    alt="Leo"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    <span className="font-bold">Leo Martinez</span> invited you to a debate
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Topic: Social Media Impact • Proposed for Oct 28</p>
                </div>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none px-5 py-2 bg-[#256af4] text-white text-xs font-bold rounded-xl hover:bg-[#256af4]/90 transition-colors">Accept</button>
                <button className="flex-1 sm:flex-none px-5 py-2 bg-slate-100 text-slate-600 text-xs font-bold rounded-xl hover:bg-slate-200 transition-colors">Decline</button>
              </div>
            </div>

            {/* Invitation 2 */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-sm opacity-80 gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                  <Bot size={24} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    Invitation sent to <span className="font-bold">Advanced AI</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Topic: Space Exploration • Waiting for confirmation</p>
                </div>
              </div>
              <button className="w-full sm:w-auto px-5 py-2 border border-slate-200 text-slate-500 text-xs font-bold rounded-xl hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all">
                Cancel Request
              </button>
            </div>
          </div>
        </section>

        {/* Completed Debates */}
        <section>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <CheckCircle2 className="text-emerald-500" size={24} />
            Completed Debates
          </h3>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[600px]">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-6 py-4 font-bold uppercase text-[10px] tracking-widest">Topic</th>
                    <th className="px-6 py-4 font-bold uppercase text-[10px] tracking-widest text-center">Date</th>
                    <th className="px-6 py-4 font-bold uppercase text-[10px] tracking-widest text-center">Result</th>
                    <th className="px-6 py-4 font-bold uppercase text-[10px] tracking-widest text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {completedDebates.map((debate) => (
                    <tr key={debate.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-5 font-bold text-slate-900">{debate.topic}</td>
                      <td className="px-6 py-5 text-center text-slate-500 whitespace-nowrap">{debate.date}</td>
                      <td className="px-6 py-5 text-center">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tight ${
                          debate.result === 'Win' 
                            ? 'bg-emerald-100 text-emerald-700' 
                            : 'bg-rose-100 text-rose-700'
                        }`}>
                          {debate.result}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-right">
                        <button className="text-[#256af4] hover:underline font-bold flex items-center gap-1 ml-auto whitespace-nowrap">
                          View Feedback <ExternalLink size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-slate-50 text-center border-t border-slate-100">
              <button className="text-slate-500 text-xs font-bold hover:text-[#256af4] transition-colors">Load More History</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
