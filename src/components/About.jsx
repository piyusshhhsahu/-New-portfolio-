import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="min-h-screen py-32 relative flex items-center">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-brand-blue/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Image / Visual */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden glass p-4"
        >
          <div className="w-full h-full rounded-2xl overflow-hidden bg-white/5 border border-white/10 relative group">
            {/* Placeholder for Profile Picture */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark to-brand-blue/20" />
            <img 
              src="/piyush.jpg" 
              alt="Piyush Sahu Profile" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-80" />
          </div>
        </motion.div>

        {/* Right: Content */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col gap-8"
        >
          <div>
            <h2 className="text-sm font-bold text-brand-blue uppercase tracking-widest mb-2">About Me</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold leading-tight">
              Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Digital Solutions</span>
            </h3>
          </div>
          
          <p className="text-gray-400 text-lg leading-relaxed">
            I am a passionate Full Stack Developer currently pursuing my B.Tech in Computer Science Engineering at SAGE University Bhopal. I specialize in the MERN stack and love creating web applications that are not just functional but visually stunning.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">
            {[
              { label: 'Projects', value: '5+' },
              { label: 'Internship', value: '1' },
              { label: 'CGPA', value: '8.2' },
              { label: 'Batch Rank', value: 'Top 15%' }
            ].map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + (i * 0.1) }}
                className="flex flex-col gap-2"
              >
                <div className="text-3xl md:text-4xl font-display font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-brand-blue font-medium tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
