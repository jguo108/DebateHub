'use client';

import React, { useState } from 'react';
import { X, Play, Users, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface ConfigureDebateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AI_MODELS = [
  { id: 'kimi', name: 'Kimi', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kimi' },
  { id: 'llama', name: 'Llama', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Llama' },
  { id: 'mistral', name: 'Mistral', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mistral' },
];

const DURATIONS = ['1 min', '5 mins', '10 mins', '30 mins', '60 mins'];

export default function ConfigureDebateModal({ isOpen, onClose }: ConfigureDebateModalProps) {
  const router = useRouter();
  const [selectedModel, setSelectedModel] = useState('kimi');
  const [topic, setTopic] = useState('');
  const [selectedDuration, setSelectedDuration] = useState('5 mins');

  const handleStart = () => {
    // In a real app, we'd save these settings to state/context/db
    router.push('/arena');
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
                <h2 className="text-xl font-bold text-slate-900">Configure AI Debate</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8 space-y-8">
              {/* AI Models */}
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Select AI Models</h3>
                <div className="grid grid-cols-3 gap-4">
                  {AI_MODELS.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => setSelectedModel(model.id)}
                      className={`relative flex flex-col items-center gap-3 p-6 rounded-3xl border-2 transition-all ${
                        selectedModel === model.id 
                          ? 'border-[#256af4] bg-[#256af4]/5' 
                          : 'border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      {selectedModel === model.id && (
                        <div className="absolute top-2 right-2 size-5 rounded-full bg-[#256af4] flex items-center justify-center text-white">
                          <Check size={12} strokeWidth={4} />
                        </div>
                      )}
                      <div className="size-16 rounded-full bg-slate-100 overflow-hidden relative border-2 border-white shadow-sm">
                        <Image 
                          src={model.avatar} 
                          alt={model.name} 
                          fill 
                          className="object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <span className="font-bold text-slate-900">{model.name}</span>
                    </button>
                  ))}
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
                  placeholder="Enter the topic for the AI debate... e.g., The impact of artificial intelligence on the future of creative arts."
                  className="w-full p-6 bg-slate-50 border border-slate-100 rounded-3xl focus:ring-2 focus:ring-[#256af4] focus:border-transparent outline-none resize-none h-32 text-sm font-medium transition-all"
                />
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
                  onClick={handleStart}
                  className="w-full py-5 bg-[#256af4] hover:bg-[#256af4]/90 text-white rounded-2xl font-black flex items-center justify-center gap-3 transition-all shadow-xl shadow-[#256af4]/20 active:scale-[0.98]"
                >
                  <span className="uppercase tracking-wider">Start Debate Now</span>
                  <Play size={18} fill="currentColor" />
                </button>
                <p className="mt-4 text-[10px] text-slate-400 font-bold">You can pause or stop the debate at any time.</p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
