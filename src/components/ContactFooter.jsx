import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { useMagnetic } from '../hooks/useMagnetic';
import { useCursor } from '../context/CursorContext';
import { IconGithub, IconLinkedin, IconTwitter, IconDribbble, IconWhatsapp } from './SocialIcons';
import { Mail, Copy, Check, Send, Sparkles, MessageSquare, User, AtSign } from 'lucide-react';

const socialIconMap = {
  Linkedin: IconLinkedin,
  Github: IconGithub,
  Whatsapp: IconWhatsapp,
  Twitter: IconTwitter,
  Dribbble: IconDribbble,
  Mail: Mail,
};

export function ContactFooter() {
  const { setCursor, resetCursor } = useCursor();
  const { ref: mailRef, position: mailPos } = useMagnetic(0.3);
  const [copied, setCopied] = useState(false);

  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const email = portfolioData.socialLinks.find(s => s.name === 'Email')?.handle || "masudd424@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // Direct FormSubmit AJAX Endpoint targeting masudd424@gmail.com
      const response = await fetch("https://formsubmit.co/ajax/masudd424@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Portfolio Message from ${formData.name}`
        })
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        // Mailto Fallback
        window.location.href = `mailto:${email}?subject=Portfolio Message from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message + "\n\nFrom: " + formData.email)}`;
        setSubmitted(true);
      }
    } catch (err) {
      // Fallback open default email client
      window.location.href = `mailto:${email}?subject=Portfolio Message from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message + "\n\nFrom: " + formData.email)}`;
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer id="contact" className="relative pt-28 pb-12 px-0 bg-white/40 backdrop-blur-sm border-t border-[#454545]/15 overflow-hidden">
      <div className="relative z-10 w-11/12 mx-auto">
        {/* Section Header */}
        <div className="mb-12 text-left">
          <div className="inline-flex items-center gap-2 rounded-[6px] border border-[#454545]/20 bg-white px-4 py-1.5 font-mono text-xs text-[#454545] uppercase tracking-widest mb-4 shadow-sm">
            <Sparkles className="h-4 w-4 animate-spin-slow text-[#454545]" />
            <span>OPEN FOR OPPORTUNITIES</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-[#1A1A1A] tracking-tight">
            LET'S WORK <span className="text-[#454545]">TOGETHER</span>
          </h2>
          <p className="mt-3 max-w-xl text-base text-[#666666] font-sans">
            Have a project in mind or want to discuss a full-time role? Fill out the message form below to send an email straight to <strong className="text-[#1A1A1A]">masudd424@gmail.com</strong>.
          </p>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Glassmorphic Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-[6px] p-6 sm:p-8 border border-[#454545]/20 bg-white shadow-md space-y-6"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-[#454545] font-bold uppercase tracking-widest mb-2">
                <MessageSquare className="h-4 w-4" />
                <span>SEND DIRECT EMAIL TO INBOX</span>
              </div>

              {/* Name Input */}
              <div>
                <label className="block font-mono text-xs text-[#1A1A1A] uppercase tracking-wider mb-2 font-semibold">
                  Your Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#666666]">
                    <User className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-[6px] bg-[#F8F9FA] border border-[#454545]/20 text-[#1A1A1A] font-sans text-sm placeholder-[#888888] focus:outline-none focus:border-[#454545] focus:ring-1 focus:ring-[#454545] transition-all"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <label className="block font-mono text-xs text-[#1A1A1A] uppercase tracking-wider mb-2 font-semibold">
                  Your Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#666666]">
                    <AtSign className="h-4 w-4" />
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@example.com"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-[6px] bg-[#F8F9FA] border border-[#454545]/20 text-[#1A1A1A] font-sans text-sm placeholder-[#888888] focus:outline-none focus:border-[#454545] focus:ring-1 focus:ring-[#454545] transition-all"
                  />
                </div>
              </div>

              {/* Message Input */}
              <div>
                <label className="block font-mono text-xs text-[#1A1A1A] uppercase tracking-wider mb-2 font-semibold">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Tell me about your project, idea, or role opportunity..."
                  required
                  className="w-full p-3.5 rounded-[6px] bg-[#F8F9FA] border border-[#454545]/20 text-[#1A1A1A] font-sans text-sm placeholder-[#888888] focus:outline-none focus:border-[#454545] focus:ring-1 focus:ring-[#454545] transition-all resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative w-full inline-flex items-center justify-center gap-3 rounded-[6px] bg-[#454545] px-8 py-4 font-display text-xs font-bold uppercase tracking-widest text-white shadow-md transition-all duration-300 hover:bg-[#1A1A1A] disabled:opacity-50"
                onMouseEnter={() => setCursor({ text: 'SEND', variant: 'hover' })}
                onMouseLeave={resetCursor}
              >
                {submitted ? (
                  <>
                    <Check className="h-4 w-4 text-white" />
                    <span>EMAIL DELIVERED TO INBOX!</span>
                  </>
                ) : isSubmitting ? (
                  <>
                    <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>SENDING TO MASUDD424@GMAIL.COM...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>SEND MESSAGE TO INBOX</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Social Links & Quick Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Info Card */}
            <div className="glass-card rounded-[6px] p-6 border border-[#454545]/20 bg-white space-y-4 shadow-sm">
              <div className="font-mono text-xs text-[#454545] font-bold uppercase tracking-widest">
                DIRECT CONTACT DETAILS
              </div>
              <div className="font-display text-2xl font-bold text-[#1A1A1A]">
                {portfolioData.personalInfo.name}
              </div>
              <p className="text-xs text-[#666666] font-mono">
                Location: {portfolioData.personalInfo.location}
              </p>
              <div className="pt-2">
                <a
                  href={`mailto:${email}`}
                  className="font-mono text-sm text-[#454545] font-bold hover:underline flex items-center gap-1.5"
                >
                  <Mail className="h-4 w-4" />
                  <span>{email}</span>
                </a>
              </div>

              {/* Copy Email Button */}
              <div ref={mailRef} style={{ transform: `translate3d(${mailPos.x}px, ${mailPos.y}px, 0px)` }} className="pt-2">
                <button
                  onClick={handleCopyEmail}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-[6px] border border-[#454545]/20 bg-[#F8F9FA] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] hover:border-[#454545] hover:bg-[#454545] hover:text-white transition-all shadow-sm"
                  onMouseEnter={() => setCursor({ text: 'COPY', variant: 'hover' })}
                  onMouseLeave={resetCursor}
                >
                  {copied ? <Check className="h-4 w-4 text-[#454545]" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'EMAIL COPIED!' : 'COPY EMAIL ADDRESS'}</span>
                </button>
              </div>
            </div>

            {/* Social Links List */}
            <div className="space-y-3">
              <div className="font-mono text-xs font-bold text-[#666666] uppercase tracking-widest px-1">
                CONNECT VIA SOCIAL PLATFORMS
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {portfolioData.socialLinks.map((social) => {
                  const Icon = socialIconMap[social.icon] || Mail;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group glass-card rounded-[6px] p-4 flex items-center gap-3 border border-[#454545]/15 bg-white hover:border-[#454545] hover:-translate-y-1 transition-all duration-300 shadow-sm"
                      onMouseEnter={() => setCursor({ text: social.name, variant: 'hover' })}
                      onMouseLeave={resetCursor}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-[#454545]/5 border border-[#454545]/15 group-hover:border-[#454545] group-hover:bg-[#454545] group-hover:text-white transition-all">
                        <Icon className="h-4 w-4 text-[#454545] group-hover:text-white" />
                      </div>
                      <div className="overflow-hidden">
                        <div className="font-display text-xs font-bold text-[#1A1A1A] group-hover:text-[#454545] transition-colors">
                          {social.name}
                        </div>
                        <div className="font-mono text-[10px] text-[#666666] truncate">
                          {social.handle}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Ticker & Copyright */}
        <div className="mt-16 pt-8 w-full flex flex-col sm:flex-row items-center justify-between font-mono text-xs text-[#666666] border-t border-[#454545]/15 gap-4">
          <div>
            © {new Date().getFullYear()} {portfolioData.personalInfo.name.toUpperCase()} — ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#454545] font-bold">FULL STACK & MERN DEVELOPER</span>
            <span>•</span>
            <span>BUILT WITH REACT & TAILWIND</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
