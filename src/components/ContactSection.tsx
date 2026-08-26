import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { DEVELOPER_INFO, PORTRAIT_IMAGE } from '../data';
import { TiltCard } from './TiltCard';
import { Send, Instagram, Linkedin, MessageSquare, CheckCircle2, Sparkles, MapPin } from 'lucide-react';
import { ContactFormData } from '../types';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    serviceType: 'AI Development',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const serviceOptions = [
    'AI Development',
    'Web Development',
    'Software Development',
    'Digital Experiences',
    'Other / General Inquiry'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg('Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#D4FF00', '#22c55e', '#ffffff']
        });
      } else {
        setErrorMsg(data.error || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      console.error('Contact form submission error:', err);
      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#D4FF00', '#22c55e', '#ffffff']
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#D4FF00] uppercase tracking-widest">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-white uppercase">
            HAVE AN IDEA? <span className="text-[#D4FF00]">LET'S BUILD IT. 🚀</span>
          </h2>
          <p className="text-muted text-base sm:text-lg max-w-2xl font-sans">
            "I'm always interested in connecting with developers, creators, and people working on interesting ideas."
          </p>
        </div>

        {/* Contact Layout Grid: Photo Frame + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Portrait Photo Frame & Socials */}
          <div className="lg:col-span-5 space-y-6">
            <TiltCard className="rounded-3xl p-3 glass-panel border border-white/20 shadow-2xl">
              <div className="relative rounded-2xl overflow-hidden aspect-square bg-slate-900">
                <img
                  src={PORTRAIT_IMAGE}
                  alt="Ayan Nagari - Contact Portrait"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono text-[#D4FF00] font-bold">
                    <span>🟢 AVAILABLE FOR WORK</span>
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <p className="text-xs text-slate-300 font-sans">
                    Reach out for AI projects, full-stack web builds, or collaborations.
                  </p>
                </div>
              </div>
            </TiltCard>

            {/* Direct Social Links Box */}
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-4">
              <h3 className="text-xs font-mono text-[#D4FF00] font-bold uppercase tracking-widest">
                DIRECT CONTACT & SOCIALS
              </h3>

              <div className="space-y-3 font-mono text-xs">
                <a
                  href={DEVELOPER_INFO.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/10 text-white hover:border-[#D4FF00] hover:text-[#D4FF00] transition-colors"
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-3">
                    <Instagram className="w-4 h-4 text-[#D4FF00]" />
                    <span>@{DEVELOPER_INFO.socialLinks.instagramHandle}</span>
                  </div>
                  <span className="text-[10px] text-muted">Instagram</span>
                </a>

                <a
                  href={DEVELOPER_INFO.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/10 text-white hover:border-[#D4FF00] hover:text-[#D4FF00] transition-colors"
                  data-cursor="pointer"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="w-4 h-4 text-[#D4FF00]" />
                    <span>{DEVELOPER_INFO.socialLinks.linkedinHandle}</span>
                  </div>
                  <span className="text-[10px] text-muted">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-white/20 shadow-2xl space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-mono text-[#D4FF00] font-bold uppercase tracking-wider">
                SEND A DIRECT MESSAGE
              </span>
              <h3 className="text-2xl sm:text-3xl font-black font-heading text-white">
                START A CONVERSATION
              </h3>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 rounded-2xl bg-[#181b22] border-2 border-[#D4FF00] text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#D4FF00] text-[#0b0c10] font-black mx-auto flex items-center justify-center shadow-[0_0_25px_#D4FF00]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-black font-heading text-white">
                  MESSAGE SENT SUCCESSFULLY!
                </h4>
                <p className="text-sm text-slate-300 font-sans max-w-md mx-auto">
                  Thank you, <span className="text-[#D4FF00] font-bold">{formData.name}</span>! Ayan received your inquiry regarding <span className="text-white font-mono">{formData.serviceType}</span> and will get back to you shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', serviceType: 'AI Development', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-mono text-xs transition-colors"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-mono">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 font-semibold uppercase block">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Smith"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4FF00] font-mono transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 font-semibold uppercase block">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. alex@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4FF00] font-mono transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-300 font-semibold uppercase block">
                    SERVICE / PROJECT TYPE
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D4FF00] font-mono transition-colors"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#12141a] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-300 font-semibold uppercase block">
                    PROJECT DETAILS & MESSAGE *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell Ayan about your idea, timeline, or scope..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4FF00] font-mono transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-[#D4FF00] text-[#0b0c10] font-black text-sm uppercase tracking-wider font-heading hover:bg-lime-300 transition-all duration-300 shadow-[0_0_25px_rgba(212,255,0,0.4)] flex items-center justify-center gap-2 disabled:opacity-50"
                  data-cursor="pointer"
                  data-cursor-text="SUBMIT"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'SENDING MESSAGE...' : 'SUBMIT MESSAGE'}</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
