import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to send message.');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
      setErrorMessage('Network error. Is the backend server running?');
    }
  };

  return (
    <section id="contact" className="min-h-[90vh] py-32 relative flex items-center">
      <div className="absolute left-1/4 bottom-0 w-96 h-96 bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-brand-blue uppercase tracking-widest mb-2"
          >
            Get In Touch
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold"
          >
            Let's work together.
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-10 lg:pr-12"
          >
            <div className="flex items-start gap-6 group">
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl group-hover:border-brand-blue/50 group-hover:bg-brand-blue/10 transition-all duration-300">
                <Mail className="w-6 h-6 text-brand-blue" />
              </div>
              <div className="pt-1">
                <h4 className="text-gray-400 text-sm font-medium mb-1 tracking-wide uppercase">Email</h4>
                <a href="mailto:piyushsahu2292@gmail.com" className="text-xl font-semibold text-white hover:text-brand-blue transition-colors">
                  piyushsahu2292@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl group-hover:border-brand-purple/50 group-hover:bg-brand-purple/10 transition-all duration-300">
                <Phone className="w-6 h-6 text-brand-purple" />
              </div>
              <div className="pt-1">
                <h4 className="text-gray-400 text-sm font-medium mb-1 tracking-wide uppercase">Phone</h4>
                <a href="tel:+917999534638" className="text-xl font-semibold text-white hover:text-brand-purple transition-colors">
                  +91 79995 34638
                </a>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl group-hover:border-brand-blue/50 group-hover:bg-brand-blue/10 transition-all duration-300">
                <MapPin className="w-6 h-6 text-brand-blue" />
              </div>
              <div className="pt-1">
                <h4 className="text-gray-400 text-sm font-medium mb-1 tracking-wide uppercase">Location</h4>
                <p className="text-xl font-semibold text-white">
                  Bhopal, Madhya Pradesh
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass p-8 md:p-12 rounded-3xl"
          >
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-gray-400 pl-4">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-brand-blue/50 focus:bg-white/10 transition-colors text-white"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-gray-400 pl-4">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 focus:outline-none focus:border-brand-purple/50 focus:bg-white/10 transition-colors text-white"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-400 pl-4">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 focus:outline-none focus:border-brand-blue/50 focus:bg-white/10 transition-colors text-white resize-none"
                ></textarea>
              </div>

              {status === 'error' && (
                <div className="text-red-400 text-sm text-center bg-red-400/10 py-3 rounded-xl border border-red-400/20">
                  {errorMessage}
                </div>
              )}

              {status === 'success' && (
                <div className="text-green-400 text-sm text-center bg-green-400/10 py-3 rounded-xl border border-green-400/20">
                  Message sent successfully! I will get back to you soon.
                </div>
              )}

              <button
                disabled={status === 'loading'}
                className="group relative w-full overflow-hidden bg-white text-brand-dark rounded-full py-4 font-bold text-lg transition-transform hover:scale-[1.02] mt-4 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
              >
                <span className="relative z-10">
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </span>
                <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-brand-blue to-brand-purple scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></div>
                <span className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white font-bold">
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
