"use client";

import { motion } from "framer-motion";
import { Copy, CheckCircle2, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "soughts8@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] bg-amber-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="inline-block px-4 py-1.5 mb-8 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-amber-500 tracking-wide uppercase">
            What&apos;s Next?
          </div>
          
          <h2 className="text-5xl md:text-7xl font-outfit font-bold mb-8">
            Let&apos;s build something <br />
            <span className="text-gradient italic pr-2">extraordinary.</span>
          </h2>
          
          <p className="text-xl text-gray-400 mb-12 max-w-xl mx-auto font-inter">
            Available for freelance projects, technical consulting, and creative collaborations. I&apos;m just an email away.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleCopy}
              className="group flex items-center gap-3 px-8 py-4 rounded-full bg-[#111] border border-white/10 hover:border-amber-500/50 transition-all duration-300"
            >
              <span className="text-gray-300 font-medium font-inter group-hover:text-white transition-colors">
                {email}
              </span>
              {copied ? (
                <CheckCircle2 className="w-5 h-5 text-amber-500" />
              ) : (
                <Copy className="w-5 h-5 text-gray-500 group-hover:text-amber-500 transition-colors" />
              )}
            </button>
            
            <a
              href="https://www.linkedin.com/in/muhammadsuleman8/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-black font-bold transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]"
            >
              Let&apos;s Connect
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
