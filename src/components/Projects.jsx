import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { FiGithub, FiExternalLink, FiX } from 'react-icons/fi';

const projects = [
  {
    id: 'fuel-rescue',
    title: 'Fuel Rescue System',
    description: 'An AI-powered system to connect users with nearby fuel rescue providers in emergency situations. Features real-time location tracking and optimized routing.',
    image: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
    github: 'https://github.com/piyusshhhsahu/fuel-rescue-system',
    demo: 'https://fuel-rescue-system.vercel.app/',
    features: [
      'Real-time geolocation tracking',
      'AI-based provider matching',
      'Secure authentication',
      'Interactive map integration'
    ]
  },
  {
    id: 'lab-manual',
    title: 'Lab Manual Submission Portal',
    description: 'A comprehensive academic portal streamlining the submission and evaluation of student lab manuals with automated grading assistance.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'Tailwind', 'Firebase', 'Express'],
    github: 'https://github.com/piyusshhhsahu/sage-lab-portal',
    demo: 'https://sage-lab-portal.vercel.app/',
    features: [
      'Role-based access control (Student/Faculty)',
      'Automated plagiarism checks',
      'PDF generation and parsing',
      'Real-time notifications'
    ]
  },
  {
    id: 'finance-dashboard',
    title: 'Finance Dashboard',
    description: 'A modern, responsive financial dashboard providing actionable insights into expenses, revenues, and investment portfolios using interactive charts.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'Recharts', 'Tailwind', 'Context API'],
    github: 'https://github.com/piyusshhhsahu/finance-dashboard',
    demo: 'https://finance-dashboard-two-umber.vercel.app/',
    features: [
      'Interactive data visualization',
      'Dark/Light mode theme',
      'Persistent LocalStorage state',
      'Responsive design'
    ]
  },
  {
    id: 'interactive-calendar',
    title: 'Interactive Calendar',
    description: 'A dynamic event scheduling application allowing users to manage tasks and appointments seamlessly with drag-and-drop functionality.',
    image: 'https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&q=80&w=800',
    tags: ['React', 'JavaScript', 'CSS'],
    github: '#',
    demo: '#',
    features: [
      'Drag and drop scheduling',
      'Monthly/Weekly/Daily views',
      'Customizable event colors',
      'Reminder notifications'
    ]
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="min-h-screen py-32 relative">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-blue/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="text-center mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-bold text-brand-blue uppercase tracking-widest mb-2"
        >
          Portfolio
        </motion.h2>
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-display font-bold"
        >
          Featured Works
        </motion.h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <Tilt 
              tiltMaxAngleX={5}
              tiltMaxAngleY={5}
              scale={1.02}
              transitionSpeed={1000}
              className="glass rounded-3xl overflow-hidden group cursor-pointer h-full flex flex-col"
            >
              <div 
                className="relative h-64 overflow-hidden"
                onClick={() => setSelectedProject(project)}
              >
                <div className="absolute inset-0 bg-brand-dark/20 z-10 group-hover:bg-transparent transition-colors duration-500" />
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <h4 className="text-2xl font-display font-bold mb-3">{project.title}</h4>
                <p className="text-gray-400 mb-6 flex-1">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-brand-blue">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <a href={project.github} className="p-3 glass rounded-full hover:bg-white/10 transition-colors hover:text-brand-blue">
                    <FiGithub size={20} />
                  </a>
                  <a href={project.demo} className="p-3 glass rounded-full hover:bg-white/10 transition-colors hover:text-brand-purple">
                    <FiExternalLink size={20} />
                  </a>
                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="ml-auto px-6 py-2 bg-white/10 hover:bg-white/20 rounded-full font-medium transition-colors text-sm"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-dark/80 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#0a0a0a] border border-white/10 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors z-20"
              >
                <FiX size={24} />
              </button>
              
              <div className="h-64 sm:h-80 relative w-full">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10" />
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-8 sm:p-12 relative z-20 -mt-20">
                <h3 className="text-3xl sm:text-5xl font-display font-bold mb-4">{selectedProject.title}</h3>
                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedProject.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-brand-blue/20 text-brand-blue border border-brand-blue/30 rounded-full text-sm font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="prose prose-invert max-w-none">
                  <h4 className="text-xl font-bold mb-2 text-white">Overview</h4>
                  <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                    {selectedProject.description}
                  </p>
                  
                  <h4 className="text-xl font-bold mb-4 text-white">Key Features</h4>
                  <ul className="space-y-3 mb-8 text-gray-300">
                    {selectedProject.features.map(feature => (
                      <li key={feature} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex gap-4 mt-8 pt-8 border-t border-white/10">
                  <a href={selectedProject.demo} className="px-8 py-3 bg-brand-blue text-white rounded-full font-medium hover:bg-blue-600 transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                    <FiExternalLink /> Live Demo
                  </a>
                  <a href={selectedProject.github} className="px-8 py-3 glass rounded-full font-medium hover:bg-white/10 transition-colors flex items-center gap-2">
                    <FiGithub /> Source Code
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
