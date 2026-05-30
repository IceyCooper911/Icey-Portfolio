import React, { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle, Mail, Instagram, Linkedin, Tv, AlertCircle, Youtube, MessageSquare, Briefcase } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({ name: false, email: false, message: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedDiscord, setCopiedDiscord] = useState(false);

  const handleDiscordClick = (discordId: string) => {
    navigator.clipboard.writeText(discordId).then(() => {
      setCopiedDiscord(true);
      setTimeout(() => {
        setCopiedDiscord(false);
      }, 2500);
    }).catch(() => {
      // Fallback in case of lack of clipboard permission
      const tempInput = document.createElement("input");
      tempInput.value = discordId;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand("copy");
      document.body.removeChild(tempInput);
      setCopiedDiscord(true);
      setTimeout(() => {
        setCopiedDiscord(false);
      }, 2500);
    });
  };

  const validateEmail = (val: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    const newErrors = {
      name: !name.trim(),
      email: !email.trim() || !validateEmail(email),
      message: !message.trim(),
    };

    setErrors(newErrors);

    if (newErrors.name || newErrors.email || newErrors.message) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Smooth visual feedback and draft loading transition
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      
      const subject = encodeURIComponent(`Design Inquiry - ${name}`);
      const body = encodeURIComponent(
        `Hi Tanmay,\n\nI would love to project together! Here are the details of my design inquiry:\n\n` +
        `----------------------------------------\n` +
        `• Name/Identity: ${name}\n` +
        `• Email Address: ${email}\n` +
        `----------------------------------------\n\n` +
        `• Project Vision & Details:\n${message}\n\n` +
        `----------------------------------------\n` +
        `Sent from your portfolio contact brief form.`
      );
      
      // Open default mail client with prepopulated draft
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;

      // Reset fields
      setName('');
      setEmail('');
      setMessage('');
      
      // Clear success notification state after timeout
      setTimeout(() => setSubmitted(false), 8000);
    }, 1200);
  };

  const handleNameChange = (val: string) => {
    setName(val);
    if (errors.name && val.trim()) {
      setErrors((prev) => ({ ...prev, name: false }));
    }
  };

  const handleEmailChange = (val: string) => {
    setEmail(val);
    if (errors.email && val.trim() && validateEmail(val)) {
      setErrors((prev) => ({ ...prev, email: false }));
    }
  };

  const handleMessageChange = (val: string) => {
    setMessage(val);
    if (errors.message && val.trim()) {
      setErrors((prev) => ({ ...prev, message: false }));
    }
  };

  const socialIcons: { [key: string]: React.ElementType } = {
    Youtube: Youtube,
    Discord: MessageSquare,
    Instagram: Instagram,
    Fiverr: Briefcase,
    LinkedIn: Linkedin,
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-brand-pink mb-2">
            04 / Conversation
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight">
            Design <span className="italic font-normal text-transparent bg-clip-text bg-linear-to-r from-brand-pink to-white">Inquiry</span>
          </h2>
          <div className="w-12 h-[2px] bg-linear-to-r from-brand-pink to-brand-cyan mt-4" />
        </div>

        {/* Contact Split Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* Left Column: Context Branding and Social Media Links */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="p-8 rounded-[2rem] glass-panel border border-white/5 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              {/* Background gradient decorative orb */}
              <div className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full bg-radial from-brand-indigo/10 to-transparent blur-3xl" />

              <h3 className="text-xl sm:text-2xl font-serif text-white tracking-wide mb-4">
                Let's project <span className="italic text-brand-cyan">together</span>
              </h3>
              
              <p className="text-gray-400 text-sm tracking-wide leading-relaxed mb-8">
                I am actively accepting freelance designer requests, editorial briefs, and premium brand identity consulting worldwide. Reach out directly or fill the digital brief.
              </p>

              {/* Mail Address Card */}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group flex items-center gap-4 p-4 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-brand-pink/30 transition-all duration-300 mb-8"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-pink/10 border border-brand-pink/20 flex items-center justify-center text-brand-pink group-hover:bg-brand-pink/20 transition-all duration-300">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[9px] font-mono tracking-widest text-gray-500 uppercase">DIRECT ENCRYPTED</span>
                  <span className="text-xs sm:text-sm text-white group-hover:text-brand-pink font-medium transition-colors duration-300">
                    {PERSONAL_INFO.email}
                  </span>
                </div>
              </a>

              {/* Social Navigation Buttons */}
              <div>
                <span className="block text-[9px] font-mono tracking-widest text-gray-500 uppercase mb-4">
                  SOCIAL DIRECTORIES
                </span>
                <div className="flex flex-wrap gap-3">
                  {PERSONAL_INFO.socials.map((soc) => {
                    const IconComp = socialIcons[soc.name] || Mail;
                    const isClickable = !!soc.url;
                    
                    if (soc.name === "Discord") {
                      return (
                        <button
                          key={soc.name}
                          onClick={() => handleDiscordClick(soc.url)}
                          className="group/dsc relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono tracking-wider bg-white/[0.02] border border-white/5 hover:border-brand-pink/40 hover:text-brand-pink transition-all duration-300 text-gray-400 cursor-pointer text-left"
                          title="Copy Discord ID"
                        >
                          <IconComp className="w-3.5 h-3.5" />
                          <span>{copiedDiscord ? "ID Copied" : `Discord`}</span>
                          <span className="absolute -top-8 left-1/2 -translate-x-1/2 scale-0 group-hover/dsc:scale-100 transition-transform duration-200 bg-[#0c0724] border border-brand-pink/20 px-2 py-1 rounded text-[9px] text-brand-pink whitespace-nowrap pointer-events-none z-20 font-mono shadow-md">
                            {copiedDiscord ? "Copied!" : `ID: ${soc.url}`}
                          </span>
                        </button>
                      );
                    }

                    if (isClickable) {
                      return (
                        <a
                          key={soc.name}
                          href={soc.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono tracking-wider bg-white/[0.02] border border-white/5 hover:border-brand-cyan/40 hover:text-brand-cyan transition-all duration-300 text-gray-400"
                          title={soc.name}
                        >
                          <IconComp className="w-3.5 h-3.5" />
                          <span>{soc.name}</span>
                        </a>
                      );
                    } else {
                      return (
                        <div
                          key={soc.name}
                          className="group relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono tracking-wider bg-white/[0.01] border border-white/5 text-gray-600 select-none cursor-default"
                        >
                          <IconComp className="w-3.5 h-3.5 opacity-50" />
                          <span>{soc.name}</span>
                          <span className="absolute -top-8 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-transform duration-200 bg-[#0c0724] border border-brand-cyan/20 px-2 py-1 rounded text-[9px] text-brand-cyan whitespace-nowrap pointer-events-none z-20 font-mono shadow-md">
                            Active Soon
                          </span>
                        </div>
                      );
                    }
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interaction Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-[2rem] glass-panel border border-white/5 relative shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
              
              <h3 className="text-lg font-serif italic text-gray-300 mb-6">
                Digital Questionnaire Brief
              </h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                
                {/* Name Input */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center">
                    <label htmlFor="form-name" className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                      Your Identity / Name
                    </label>
                    {errors.name && (
                      <span className="text-[9px] font-mono tracking-wider text-brand-pink flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Name is required
                      </span>
                    )}
                  </div>
                  <input
                    id="form-name"
                    type="text"
                    value={name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="e.g. Alexis Carter"
                    className={`w-full px-5 py-3.5 rounded-xl bg-white/[0.02] border text-white placeholder-gray-600 focus:outline-hidden transition-all duration-300 text-sm font-sans tracking-wide ${
                      errors.name 
                        ? 'border-brand-pink/50 focus:border-brand-pink' 
                        : 'border-white/10 focus:border-brand-cyan'
                    }`}
                  />
                </div>

                {/* Email Input */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center">
                    <label htmlFor="form-email" className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                      Electronic Address
                    </label>
                    {errors.email && (
                      <span className="text-[9px] font-mono tracking-wider text-brand-pink flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Enter a valid email address
                      </span>
                    )}
                  </div>
                  <input
                    id="form-email"
                    type="email"
                    value={email}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    placeholder="e.g. alexis@brandspace.co"
                    className={`w-full px-5 py-3.5 rounded-xl bg-white/[0.02] border text-white placeholder-gray-600 focus:outline-hidden transition-all duration-300 text-sm font-sans tracking-wide ${
                      errors.email 
                        ? 'border-brand-pink/50 focus:border-brand-pink' 
                        : 'border-white/10 focus:border-brand-cyan'
                    }`}
                  />
                </div>

                {/* Message Input */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center">
                    <label htmlFor="form-message" className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                      Project Vision / Space Details
                    </label>
                    {errors.message && (
                      <span className="text-[9px] font-mono tracking-wider text-brand-pink flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Details are required
                      </span>
                    )}
                  </div>
                  <textarea
                    id="form-message"
                    rows={4}
                    value={message}
                    onChange={(e) => handleMessageChange(e.target.value)}
                    placeholder="Tell me about the goals, the tactile feeling, timeline..."
                    className={`w-full px-5 py-3.5 rounded-xl bg-white/[0.02] border text-white placeholder-gray-600 focus:outline-hidden transition-all duration-300 text-sm font-sans tracking-wide resize-none ${
                      errors.message 
                        ? 'border-brand-pink/50 focus:border-brand-pink' 
                        : 'border-white/10 focus:border-brand-cyan'
                    }`}
                  />
                </div>

                {/* Submit button with visual states */}
                <div className="relative mt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 bg-linear-to-r from-brand-indigo to-brand-purple hover:from-brand-cyan hover:to-brand-indigo text-white text-xs font-mono uppercase tracking-[0.2em] font-semibold rounded-xl shadow-[0_0_20px_rgba(75,29,255,0.25)] hover:shadow-[0_0_35px_rgba(0,229,255,0.4)] hover:scale-[1.01] transform transition-all duration-500 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-dashed border-white animate-spin" />
                        <span>Generating Mail Draft...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Brief</span>
                        <Send className="w-3.5 h-3.5 text-white/80" />
                      </>
                    )}
                  </button>
                </div>

                {/* Success Banner */}
                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl border border-brand-cyan/30 bg-brand-cyan/10 flex items-center gap-3 text-brand-cyan text-xs font-serif italic"
                    >
                      <CheckCircle className="w-5 h-5 text-brand-cyan flex-shrink-0" />
                      <div>
                        Opening your default mail app... Draft details pre-loaded! If your client doesn't spawn automatically, please send your brief copy to {PERSONAL_INFO.email}.
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
