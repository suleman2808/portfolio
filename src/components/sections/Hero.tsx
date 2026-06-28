"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

const ROLES = [
  "Backend Engineer",
  "AI Content Creator",
  "UGC Ad Specialist",
  "Full Stack Developer",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentRole = ROLES[roleIndex];
    
    if (isDeleting) {
      if (displayText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      } else {
        timer = setTimeout(() => {
          setDisplayText(currentRole.substring(0, displayText.length - 1));
        }, 50);
      }
    } else {
      if (displayText === currentRole) {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      } else {
        timer = setTimeout(() => {
          setDisplayText(currentRole.substring(0, displayText.length + 1));
        }, 100);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-amber-600/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-amber-900/10 rounded-full blur-[100px] mix-blend-screen" />
      </div>

      <div className="container relative z-10 px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-sm font-semibold text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.18)]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
            </span>
            Available for new opportunities
          </motion.div>
          
          <h1 className="font-outfit text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight mb-6 text-white">
            Muhammad <br />
            <span className="text-gradient">Suleman.</span>
          </h1>
          
          <div className="h-10 md:h-12 mb-8">
            <span className="font-inter text-xl md:text-2xl text-gray-400">
              I am a <span className="text-white font-medium">{displayText}</span>
              <span className="animate-pulse">|</span>
            </span>
          </div>

          <p className="text-gray-400 text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
            Crafting scalable backend architectures and designing jaw-dropping AI-driven creative content.
          </p>

          <motion.a
            href="#work"
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full p-px overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span className="absolute inset-[-120%] bg-[conic-gradient(from_90deg,transparent_0deg,rgba(251,191,36,0.95)_90deg,transparent_180deg,rgba(16,185,129,0.55)_270deg,transparent_360deg)] opacity-70 transition-transform duration-700 group-hover:rotate-180" />
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600" />
            <span className="relative z-10 flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600 px-8 py-4 font-bold text-black shadow-[0_16px_36px_rgba(245,158,11,0.28)] transition-shadow duration-300 group-hover:shadow-[0_22px_50px_rgba(245,158,11,0.45)]">
              <span className="absolute inset-0 -translate-x-full skew-x-[-18deg] bg-white/30 transition-transform duration-700 ease-out group-hover:translate-x-full" />
              <span className="relative">View My Work</span>
              <ArrowUpRight className="relative h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </motion.a>
        </motion.div>

        {/* Image Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          className="relative lg:h-[600px] flex items-center justify-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px] rounded-full overflow-hidden bg-[#111] shadow-[0_0_40px_rgba(245,158,11,0.24)]">
            <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-20 bg-cover" />
            <div className="relative w-full h-full">
              <img
                src="/images/profile.png?updated=20260628-2"
                alt="Muhammad Suleman"
                className="absolute inset-0 z-10 h-full w-full object-cover transition-all duration-700"
              />
            </div>
          </div>
          
          {/* Floating elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute top-10 right-10 w-24 h-24 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center shadow-xl z-20"
          >
            <span className="text-amber-500 font-bold font-outfit text-xl">API</span>
          </motion.div>
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-10 left-10 w-24 h-24 bg-white/5 backdrop-blur-xl border border-amber-500/20 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.2)] z-20"
          >
            <span className="text-white font-bold font-outfit text-xl">AI</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
