'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Eye, EyeOff, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4 lg:px-20">
        <div className="flex items-center gap-2 text-[#256af4]">
          <div className="size-8">
            <MessageSquare className="w-full h-full fill-current" />
          </div>
          <h2 className="text-slate-900 text-xl font-bold leading-tight tracking-tight">DebateHub</h2>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-[#f5f6f8]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
        >
          <div className="w-full h-48 relative overflow-hidden">
            <Image 
              src="https://picsum.photos/seed/classroom/800/600" 
              alt="Classroom"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>

          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
              <p className="text-slate-500 mt-2">Log in to your student account to continue.</p>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700" htmlFor="email">
                  Email Address
                </label>
                <input 
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-[#256af4] focus:ring-2 focus:ring-[#256af4]/20 outline-none transition-all" 
                  id="email" 
                  type="email" 
                  placeholder="name@school.edu"
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-slate-700" htmlFor="password">
                    Password
                  </label>
                  <a className="text-xs font-medium text-[#256af4] hover:underline" href="#">Forgot Password?</a>
                </div>
                <div className="relative">
                  <input 
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-12 text-slate-900 focus:border-[#256af4] focus:ring-2 focus:ring-[#256af4]/20 outline-none transition-all" 
                    id="password" 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <Link 
                href="/dashboard"
                className="block w-full bg-[#256af4] hover:bg-[#256af4]/90 text-white font-bold py-4 rounded-xl text-center transition-all shadow-lg shadow-[#256af4]/20"
              >
                Sign In
              </Link>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-500">
                Don&apos;t have an account? 
                <a className="font-bold text-[#256af4] hover:underline ml-1" href="#">Sign Up</a>
              </p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
