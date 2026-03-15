'use client';

import React from 'react';
import Image from 'next/image';
import Sidebar from '@/components/Sidebar';
import { 
  Search, 
  Filter, 
  UserPlus, 
  MessageSquare, 
  Swords, 
  Users,
  Circle
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function NetworkPage() {
  const searchResults = [
    { id: 1, name: 'Luna Thompson', level: 15, xp: '3,200', seed: 'Luna' },
    { id: 2, name: 'Leo Rodriguez', level: 9, xp: '1,850', seed: 'Leo' },
    { id: 3, name: 'Maya Patel', level: 22, xp: '5,400', seed: 'Maya' }
  ];

  const currentNetwork = [
    { id: 1, name: 'Oliver Chen', status: 'Online Now', seed: 'Oliver', online: true },
    { id: 2, name: 'Sophie Bell', status: 'Offline', seed: 'Sophie', online: false },
    { id: 3, name: 'Arjun Singh', status: 'Online Now', seed: 'Arjun', online: true }
  ];

  const pendingRequests = [
    { id: 1, name: 'Emma Watson', school: 'Oxford Middle School', seed: 'Emma' },
    { id: 2, name: 'Tyler Vance', school: 'Pinecrest Academy', seed: 'Tyler' }
  ];

  return (
    <div className="flex min-h-screen bg-[#f5f6f8]">
      <Sidebar />
      
      <main className="flex-1 lg:ml-64 p-4 md:p-8">
        <header className="mb-10 mt-12 lg:mt-0">
          <h2 className="text-slate-900 text-2xl md:text-3xl font-black tracking-tight mb-2">Debate Network</h2>
          <p className="text-slate-500 font-medium">Connect with fellow debaters and find your next challenge!</p>
        </header>

        <div className="grid grid-cols-12 gap-8">
          {/* Main Content: Find and Current Network */}
          <div className="col-span-12 lg:col-span-8 space-y-8">
            {/* Find New Friends */}
            <section className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Search className="text-[#256af4]" size={24} />
                Find New Friends
              </h3>
              
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-[#256af4] transition-all text-sm font-medium" 
                    placeholder="Search by name, school, or interest..." 
                    type="text"
                  />
                </div>
                <div className="flex gap-4">
                  <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-4 bg-slate-100 hover:bg-slate-200 rounded-2xl font-bold transition-colors text-sm text-slate-700">
                    <Filter size={18} />
                    Filters
                  </button>
                  <button className="flex-1 md:flex-none px-10 py-4 bg-[#256af4] text-white font-bold rounded-2xl hover:bg-[#256af4]/90 transition-all shadow-lg shadow-[#256af4]/20 text-sm">
                    Search
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {searchResults.map((user) => (
                  <motion.div 
                    key={user.id}
                    whileHover={{ x: 4 }}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-[#256af4]/20 transition-all gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="size-12 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm relative shrink-0">
                        <Image src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.seed}`} alt={user.name} fill className="object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{user.name}</h4>
                        <p className="text-xs text-slate-500 font-medium">Level {user.level} • {user.xp} XP</p>
                      </div>
                    </div>
                    <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-[#256af4]/10 text-[#256af4] hover:bg-[#256af4] hover:text-white rounded-xl font-bold text-xs transition-all">
                      <UserPlus size={14} />
                      Add Friend
                    </button>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Current Network */}
            <section className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Users className="text-[#256af4]" size={24} />
                  Current Network
                </h3>
                <span className="px-4 py-1.5 bg-[#256af4]/10 text-[#256af4] text-xs font-black rounded-full uppercase tracking-wider">
                  12 Friends
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {currentNetwork.map((friend) => (
                  <div key={friend.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="relative">
                        <div className="size-14 rounded-2xl bg-white overflow-hidden border border-slate-200 shadow-sm relative shrink-0">
                          <Image src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${friend.seed}`} alt={friend.name} fill className="object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <Circle 
                          size={14} 
                          className={friend.online ? "absolute -bottom-1 -right-1 fill-green-500 text-white stroke-2" : "absolute -bottom-1 -right-1 fill-slate-400 text-white stroke-2"} 
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{friend.name}</h4>
                        <p className={`text-[10px] font-black uppercase tracking-widest ${friend.online ? "text-green-500" : "text-slate-400"}`}>
                          {friend.status}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="flex items-center justify-center gap-2 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all text-slate-700">
                        <MessageSquare size={16} />
                        Chat
                      </button>
                      <button 
                        disabled={!friend.online}
                        className={`flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all ${
                          friend.online 
                            ? "bg-[#256af4] text-white hover:bg-[#256af4]/90 shadow-lg shadow-[#256af4]/20" 
                            : "bg-slate-200 text-slate-400 cursor-not-allowed"
                        }`}
                      >
                        <Swords size={16} />
                        Challenge
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar: Pending Requests */}
          <aside className="col-span-12 lg:col-span-4 space-y-8">
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm sticky top-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold flex items-center gap-2 text-slate-900">
                  <UserPlus className="text-[#256af4]" size={20} />
                  Requests
                </h3>
                <span className="flex h-6 w-6 items-center justify-center bg-red-500 text-white text-[10px] font-black rounded-full">
                  2
                </span>
              </div>

              <div className="space-y-6">
                {pendingRequests.map((req) => (
                  <div key={req.id} className="p-5 bg-[#256af4]/5 rounded-2xl border border-[#256af4]/10">
                    <div className="flex items-center gap-4 mb-5">
                      <div className="size-12 rounded-full bg-white overflow-hidden border-2 border-white shadow-sm relative shrink-0">
                        <Image src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${req.seed}`} alt={req.name} fill className="object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-900">{req.name}</h4>
                        <p className="text-xs text-slate-500 font-medium">{req.school}</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button className="flex-1 py-2.5 bg-[#256af4] text-white rounded-xl text-xs font-bold hover:bg-[#256af4]/90 transition-all shadow-md shadow-[#256af4]/10">
                        Accept
                      </button>
                      <button className="flex-1 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all">
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
