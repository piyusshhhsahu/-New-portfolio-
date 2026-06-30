import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaDatabase, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiJavascript, SiTailwindcss, SiRedux, SiExpress, SiMongodb, SiMysql, SiFirebase, SiPostman, SiVercel, SiRender } from 'react-icons/si';

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: FaReact, color: '#61DAFB' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Redux', icon: SiRedux, color: '#764ABC' },
      { name: 'HTML', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS', icon: FaCss3Alt, color: '#1572B6' },
    ]
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: FaNodeJs, color: '#339933' },
      { name: 'Express', icon: SiExpress, color: '#FFFFFF' },
      { name: 'REST API', icon: FaNodeJs, color: '#339933' },
    ]
  },
  {
    title: 'Database',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
    ]
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: FaGitAlt, color: '#F05032' },
      { name: 'GitHub', icon: FaGithub, color: '#FFFFFF' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'Vercel', icon: SiVercel, color: '#000000' },
      { name: 'Render', icon: SiRender, color: '#46E3B7' },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen py-32 relative">
      <div className="absolute right-0 top-1/3 w-96 h-96 bg-brand-purple/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="text-center mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-bold text-brand-purple uppercase tracking-widest mb-2"
        >
          My Arsenal
        </motion.h2>
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-display font-bold"
        >
          Technologies & Tools
        </motion.h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
        {skillCategories.map((category, i) => (
          <motion.div 
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="flex flex-col gap-6"
          >
            <h4 className="text-2xl font-display font-semibold text-white/90 border-b border-white/10 pb-4">
              {category.title}
            </h4>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
              {category.skills.map((skill) => (
                <Tilt 
                  key={skill.name}
                  tiltMaxAngleX={15}
                  tiltMaxAngleY={15}
                  scale={1.05}
                  transitionSpeed={2000}
                  className="glass rounded-2xl p-4 flex flex-col items-center justify-center gap-3 group hover:border-brand-blue/50 transition-colors cursor-pointer relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <skill.icon 
                    className="text-4xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                    style={{ color: skill.color }}
                  />
                  <span className="text-xs font-medium text-gray-400 group-hover:text-white transition-colors text-center">
                    {skill.name}
                  </span>
                </Tilt>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
