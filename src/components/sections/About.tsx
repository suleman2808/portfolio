"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-outfit font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-transparent rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-outfit font-semibold mb-6 text-white">
              Bridging Code & Creativity
            </h3>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-inter">
              <p>
                I am a unique blend of technical expertise and creative vision. As a <strong className="text-amber-500 font-medium">Backend Engineer</strong>, I architect robust, scalable, and high-performance systems. I thrive on complex problem-solving and optimizing data flows.
              </p>
              <p>
                Simultaneously, as an <strong className="text-amber-500 font-medium">AI Creative Content Creator</strong>, I leverage cutting-edge generative AI models to produce breathtaking visual content, high-converting UGC ads, and compelling brand narratives.
              </p>
              <p>
                This duality allows me to not only build the engines that power modern applications but also design the captivating experiences that sit on top of them. I don't just write code; I craft digital experiences.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="bg-[#111] p-6 rounded-2xl border border-white/5">
                <div className="text-4xl font-outfit font-bold text-white mb-2">3+</div>
                <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Years Exp</div>
              </div>
              <div className="bg-[#111] p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
                <div className="absolute inset-0 bg-amber-500/5 group-hover:bg-amber-500/10 transition-colors duration-300" />
                <div className="text-4xl font-outfit font-bold text-amber-500 mb-2">20+</div>
                <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">Projects</div>
              </div>
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-2xl font-outfit font-semibold mb-8 text-white">
              My Arsenal
            </h3>
            <div className="flex flex-wrap gap-3 md:gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.5 + index * 0.05,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 20px rgba(245,158,11,0.3)",
                    borderColor: "rgba(245,158,11,0.5)"
                  }}
                  className="px-5 py-3 rounded-full bg-[#111] border border-white/10 text-gray-300 font-medium transition-colors cursor-default"
                >
                  {skill}
                </motion.div>
              ))}
            </div>

            <div className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-[#151515] to-[#0a0a0a] border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-[50px] rounded-full" />
              <h4 className="text-xl font-outfit font-bold text-white mb-2 relative z-10">
                Always Learning
              </h4>
              <p className="text-gray-400 relative z-10">
                The tech landscape evolves rapidly, and so do I. Currently diving deeper into advanced LLM orchestration and 3D web experiences.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
