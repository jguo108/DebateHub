'use client';

import React, { useState } from 'react';
import { X, Send, Users, Search, Calendar, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ScheduleFriendModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DURATIONS = ['1 min', '5 mins', '10 mins', '30 mins', '60 mins'];

export default function ScheduleFriendModal({ isOpen, onClose }: ScheduleFriendModalProps) {
  const [opponent, setOpponent] = useState('');
  const [topic, setTopic] = useState('');
  const [date, setDate] = useState('2023-10-27');
  const [time, setTime] = useState('14:00');
  const [selectedDuration, setSelectedDuration] = useState('5 mins');

  const handleSend = () => {
    // In a real app, we'd send the invitation to the backend
    alert('Invitation sent!');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-[32px] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-[#256af4]/10 flex items-center justify-center text-[#256af4]">
                  <Users size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Schedule Friend Debate</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8 space-y-8">
              {/* Select Opponent */}
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Select Opponent</h3>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    value={opponent}
                    onChange={(e) => setOpponent(e.target.value)}
                    placeholder="Search friends by name..."
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-[#256af4] focus:border-transparent outline-none text-sm font-medium transition-all"
                  />
                </div>
              </div>

              {/* Debate Topic */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Debate Topic</h3>
                  <span className="text-[10px] font-bold text-slate-400">{topic.length} / 200</span>
                </div>
                <textarea
                  value={topic}
                  onChange={(e) => setTopic(e.target.value.slice(0, 200))}
                  placeholder="What would you like to debate about? e.g., Is pineapple a valid pizza topping?"
                  className="w-full p-6 bg-slate-50 border border-slate-100 rounded-3xl focus:ring-2 focus:ring-[#256af4] focus:border-transparent outline-none resize-none h-32 text-sm font-medium transition-all"
                />
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Date and Time</h3>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-[#256af4] focus:border-transparent outline-none text-sm font-medium transition-all appearance-none"
                    />
                  </div>
                </div>
                <div className="flex flex-col justify-end">
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-[#256af4] focus:border-transparent outline-none text-sm font-medium transition-all appearance-none"
                    />
                  </div>
                </div>
              </div>

              {/* Duration */}
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Duration</h3>
                <div className="flex flex-wrap gap-3">
                  {DURATIONS.map((duration) => (
                    <button
                      key={duration}
                      onClick={() => setSelectedDuration(duration)}
                      className={`px-6 py-3 rounded-full text-sm font-bold transition-all ${
                        selectedDuration === duration
                          ? 'bg-[#256af4] text-white shadow-lg shadow-[#256af4]/20'
                          : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {duration}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 text-center">
                <button 
                  onClick={handleSend}
                  className="w-full py-5 bg-[#256af4] hover:bg-[#256af4]/90 text-white rounded-2xl font-black flex items-center justify-center gap-3 transition-all shadow-xl shadow-[#256af4]/20 active:scale-[0.98]"
                >
                  <span className="uppercase tracking-wider">Send Invitation</span>
                  <Send size={18} fill="currentColor" />
                </button>
                <p className="mt-4 text-[10px] text-slate-400 font-bold">The recipient will receive a notification to join the debate.</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
