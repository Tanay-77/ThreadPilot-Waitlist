'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Beams from '@/components/Beams';
import Image from 'next/image';

export default function Hero() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [count, setCount] = useState(23);

  useEffect(() => {
    fetch('/api/waitlist')
      .then((res) => res.json())
      .then((data) => {
        if (data.count) setCount(data.count);
      })
      .catch((err) => console.error("Could not fetch count:", err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setCount(data.count);
        setEmail('');
        // Reset success message after 3 seconds
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (err) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden flex flex-col items-center justify-center font-sans selection:bg-white/20">
      {/* Navigation Header */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-6 z-50 rounded-full px-6 py-4 border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-between w-[90%] max-w-3xl ring-1 ring-white/5"
      >
        <div className="flex items-center gap-2 font-semibold text-lg text-white">
          <Image
            src="/icon128.png"
            alt="ThreadPilot Logo"
            width={24}
            height={24}
            className="rounded-md"
          />
          ThreadPilot
        </div>
        <div className="flex items-center gap-6 text-sm font-medium text-gray-300">
          <a href="#" className="text-white transition-colors">Home</a>
          <a href="#" className="hover:text-white transition-colors">Watch Demo</a>
        </div>
      </motion.nav>

      {/* Background Beams */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Beams
          beamWidth={3}
          beamHeight={30}
          beamNumber={20}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={30}
        />
      </div>

      <main className="relative z-10 w-full max-w-4xl mx-auto px-6 flex flex-col items-center text-center mt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-8 inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-medium text-gray-200 transition-all hover:bg-white/10 cursor-default"
        >
          <span className="text-base"></span>
          Early Access
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="text-5xl sm:text-6xl md:text-7xl font-medium tracking-tight mb-8 leading-[1.1] text-white"
        >
          Stop scrolling through long
          <span className="font-serif italic font-normal"> AI chats.</span>
        </motion.h1>

        {/* Subheading (kept subtle matching the monochrome aesthetic) */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="max-w-2xl text-base sm:text-lg text-gray-400 mb-10 leading-relaxed"
        >
          ThreadPilot adds a smart sidebar to ChatGPT, Claude, and Gemini so you
          can jump to any chats instantly.
        </motion.p>

        {/* CTA Section */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="w-full max-w-md flex flex-col sm:flex-row gap-3 mb-8"
          onSubmit={handleSubmit}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            disabled={status === 'loading' || status === 'success'}
            className="flex-1 px-5 py-3.5 rounded-full bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-white/20 transition-all duration-300 backdrop-blur-md disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className={`px-8 py-3.5 rounded-full font-semibold transition-all duration-300 active:scale-95 whitespace-nowrap ${status === 'success' ? 'bg-green-500 text-white hover:bg-green-600' :
              status === 'loading' ? 'bg-neutral-400 text-black cursor-not-allowed' :
                'bg-white text-black hover:bg-neutral-200'
              }`}
          >
            {status === 'loading' ? 'Joining...' : status === 'success' ? 'Joined!' : 'Join Waitlist'}
          </button>
        </motion.form>

        {/* Social Proof & Goal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-3 text-sm text-gray-400 font-medium">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-purple-600 border-2 border-black flex items-center justify-center text-[10px] font-bold text-white z-10">S</div>
              <div className="w-8 h-8 rounded-full bg-blue-600 border-2 border-black flex items-center justify-center text-[10px] font-bold text-white z-20">M</div>
              <div className="w-8 h-8 rounded-full bg-pink-600 border-2 border-black flex items-center justify-center text-[10px] font-bold text-white z-30">A</div>
              <div className="w-8 h-8 rounded-full bg-cyan-500 border-2 border-black flex items-center justify-center text-[10px] font-bold text-white z-40">K</div>
              <div className="w-8 h-8 rounded-full bg-purple-700 border-2 border-black flex items-center justify-center text-[10px] font-bold text-white z-50">J</div>
            </div>
            <span>
              Join <span className="text-white font-bold">{count}+</span> people on waitlist
            </span>
          </div>
          <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-500 backdrop-blur-md">
            If 100 people join, I’ll launch it on Chrome Web Store
          </div>
        </motion.div>
      </main>
    </div>
  );
}
