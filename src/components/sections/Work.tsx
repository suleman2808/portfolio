"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { creativeWork, devCaseStudies } from "@/lib/data";
import type { CreativeWork } from "@/lib/data";

interface CreativeCardProps {
  work: CreativeWork;
  idx: number;
  activeAudioId: string | null;
  setActiveAudioId: (id: string | null) => void;
}

function CreativeCard({ work, idx, activeAudioId, setActiveAudioId }: CreativeCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasVideo = Boolean(work.videoSrc);
  const hasAudio = activeAudioId === work.id;
  const toggleAudio = () => {
    if (!hasVideo) {
      return;
    }

    setActiveAudioId(hasAudio ? null : work.id);
  };

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay can still be blocked in edge cases; a click retries playback.
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.muted = !hasAudio;

    if (hasAudio) {
      video.play().catch(() => {
        video.muted = true;
        setActiveAudioId(null);
      });
    }
  }, [hasAudio, setActiveAudioId]);

  return (
    <motion.div
      key={work.id}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: idx * 0.1 }}
      onClick={toggleAudio}
      className={`group relative rounded-3xl overflow-hidden bg-[#111] border border-white/5 ${
        idx === 0 ? "md:col-span-2 lg:col-span-2 row-span-2" : ""
      } ${hasVideo ? "cursor-pointer" : ""}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a]" />

      {hasVideo ? (
        <video
          ref={videoRef}
          src={work.videoSrc}
          poster={work.poster || work.thumbnail}
          muted={!hasAudio}
          playsInline
          loop
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}

      <div className="absolute inset-0 bg-black/35 group-hover:bg-black/10 transition-colors duration-500 z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 z-20 pointer-events-none" />
      <div className="absolute inset-0 bg-amber-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 mix-blend-overlay pointer-events-none" />

      <div className="absolute inset-x-0 bottom-0 p-8 z-30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 pointer-events-none">
        <div className="inline-block px-3 py-1 mb-3 rounded-full bg-amber-500/20 border border-amber-500/50 backdrop-blur-md text-amber-400 text-xs font-bold tracking-wider uppercase">
          {work.category}
        </div>
        <h3 className="text-2xl md:text-3xl font-outfit font-bold text-white mb-2">
          {work.title}
        </h3>
        <p className="text-gray-300 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          {work.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Work() {
  const [activeTab, setActiveTab] = useState<"creative" | "dev">("creative");
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);

  return (
    <section id="work" className="py-24 md:py-32 relative bg-[#050505]">
      <div className="absolute inset-0 z-0 bg-[url('/images/noise.png')] opacity-20 mix-blend-overlay pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-outfit font-bold mb-4">
              Selected <span className="text-gradient">Work</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-transparent rounded-full" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex p-1.5 bg-[#111] rounded-full border border-white/10 relative w-fit shadow-inner"
          >
            <button
              onClick={() => setActiveTab("creative")}
              className={`relative px-8 py-3 rounded-full font-medium text-sm transition-colors duration-300 overflow-hidden ${
                activeTab === "creative" ? "text-black" : "text-gray-400 hover:text-white"
              }`}
            >
              {activeTab === "creative" && (
                <motion.span
                  layoutId="work-tab-pill"
                  className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              <span className="relative z-10">Creative</span>
            </button>
            <button
              onClick={() => setActiveTab("dev")}
              className={`relative px-8 py-3 rounded-full font-medium text-sm transition-colors duration-300 overflow-hidden ${
                activeTab === "dev" ? "text-black" : "text-gray-400 hover:text-white"
              }`}
            >
              {activeTab === "dev" && (
                <motion.span
                  layoutId="work-tab-pill"
                  className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              <span className="relative z-10">Development</span>
            </button>
          </motion.div>
        </div>

        <div className="min-h-[600px]">
          <AnimatePresence mode="wait">
            {activeTab === "creative" ? (
              <motion.div
                key="creative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]"
              >
                {creativeWork.map((work, idx) => (
                  <CreativeCard
                    key={work.id}
                    work={work}
                    idx={idx}
                    activeAudioId={activeAudioId}
                    setActiveAudioId={setActiveAudioId}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="dev"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
              >
                {devCaseStudies.map((study, idx) => (
                  <motion.div
                    key={study.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="group relative bg-[#111] p-6 md:p-7 rounded-3xl border border-white/5 hover:border-amber-500/30 transition-all duration-500 hover:shadow-[0_10px_40px_rgba(245,158,11,0.1)] overflow-hidden"
                  >
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/20 blur-[50px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    <div className="relative z-10 flex flex-col h-full">
                      <h3 className="text-2xl font-outfit font-bold text-white mb-4 group-hover:text-amber-400 transition-colors">
                        {study.title}
                      </h3>

                      <div className="flex flex-wrap gap-2 mb-5">
                        {study.techStack.map((tech) => (
                          <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-gray-300">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <p className="text-sm text-amber-200/80 font-medium mb-4">
                        {study.role}
                      </p>

                      <p className="text-gray-400 text-sm leading-relaxed mb-5">
                        {study.description}
                      </p>

                      <div className="bg-black/45 p-5 rounded-2xl border border-white/5 mb-5">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Core Challenge</h4>
                        <p className="text-sm text-gray-400 leading-relaxed">
                          {study.challenge}
                        </p>
                      </div>

                      <div className="bg-black/45 p-5 rounded-2xl border border-white/5 mb-5">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">What I Delivered</h4>
                        <ul className="space-y-3">
                          {study.outcomes.map((outcome, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-gray-400">
                              <span className="text-amber-500 mt-0.5 font-bold">-</span>
                              {outcome}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-auto rounded-2xl bg-amber-500/10 border border-amber-500/20 px-5 py-4 text-sm font-semibold text-amber-300">
                        {study.metrics}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
