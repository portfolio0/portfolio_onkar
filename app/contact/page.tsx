'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Copy, Send, Phone, Mail, MapPin, AlertCircle, Github, Linkedin } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';

const PURPOSE_OPTIONS = [
  'Job Opportunity',
  'Full-Time / Career Opportunity',
  'Project / Collaboration',
  'Just Want to Connect',
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    purpose: 'Job Opportunity',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText('Onkarnanvare9@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          inquiryType: formData.purpose,
          message: formData.message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
      } else {
        setStatus('success');
      }
    } catch (err) {
      setStatus('error');
      setErrorMessage('Network connection error. Please try again or email directly.');
    }
  };

  return (
    <div className="min-h-screen py-16 sm:py-24 px-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="border-b border-white/[0.08] pb-16 space-y-6">
          <div className="flex items-center space-x-3 font-mono text-xs text-[#E05A38]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E05A38]" />
            <span className="uppercase tracking-widest">CONTACT</span>
          </div>

          <h1 className="font-serif fluid-hero font-normal text-[#F6F3EC] leading-[0.96] tracking-tight">
            Let&apos;s connect.
          </h1>

          <p className="font-sans text-xl sm:text-2xl font-light text-[#9E9B91] max-w-3xl leading-relaxed">
            Interested in my work, a job opportunity, collaboration, or just want to say hello? Feel free to reach out.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-12 gap-12 lg:gap-16 pt-16">
          {/* Left Column: Form */}
          <div className="col-span-12 lg:col-span-8">
            <div className="rounded-2xl bg-[#141311] border border-white/[0.08] p-8 sm:p-12">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 mx-auto">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>

                    <div className="space-y-2 max-w-md mx-auto">
                      <h3 className="font-serif text-3xl text-[#F6F3EC]">Message Received</h3>
                      <p className="font-sans text-sm text-[#9E9B91] leading-relaxed">
                        Thank you for reaching out, <strong className="text-[#F6F3EC]">{formData.name}</strong>. I have received your message and will reply to your email as soon as possible.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setStatus('idle');
                        setFormData({
                          name: '',
                          email: '',
                          purpose: 'Job Opportunity',
                          message: '',
                        });
                      }}
                      className="rounded-full bg-[#1C1B18] border border-white/[0.1] px-6 py-2.5 font-mono text-xs text-[#E05A38] hover:border-[#E05A38] transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Error Banner */}
                    {status === 'error' && (
                      <div className="flex items-center space-x-3 rounded-lg bg-red-950/30 border border-red-500/30 p-4 text-xs font-mono text-red-400">
                        <AlertCircle className="h-4 w-4" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Purpose Options */}
                    <div className="space-y-3">
                      <label className="block font-mono text-xs text-[#9E9B91] uppercase tracking-wider">
                        How can I help you?
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {PURPOSE_OPTIONS.map((type) => {
                          const isSelected = formData.purpose === type;
                          return (
                            <button
                              type="button"
                              key={type}
                              onClick={() => setFormData({ ...formData, purpose: type })}
                              className={`rounded-full px-4 py-2 font-mono text-xs transition-all ${
                                isSelected
                                  ? 'bg-[#E05A38] text-[#F6F3EC] font-semibold'
                                  : 'bg-[#1C1B18] text-[#9E9B91] hover:text-[#F6F3EC] border border-white/[0.06]'
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Name and Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block font-mono text-xs text-[#9E9B91] uppercase tracking-wider">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rahul Sharma"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full rounded-lg bg-[#0E0D0B] border border-white/[0.08] px-4 py-3.5 font-sans text-sm text-[#F6F3EC] placeholder-[#6B6860] focus:border-[#E05A38] focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block font-mono text-xs text-[#9E9B91] uppercase tracking-wider">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="rahul@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full rounded-lg bg-[#0E0D0B] border border-white/[0.08] px-4 py-3.5 font-sans text-sm text-[#F6F3EC] placeholder-[#6B6860] focus:border-[#E05A38] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label className="block font-mono text-xs text-[#9E9B91] uppercase tracking-wider">
                        Message *
                      </label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell me about the opportunity or your message..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full rounded-lg bg-[#0E0D0B] border border-white/[0.08] p-4 font-sans text-sm text-[#F6F3EC] placeholder-[#6B6860] focus:border-[#E05A38] focus:outline-none transition-colors leading-relaxed"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2 flex items-center justify-between">
                      <span className="font-mono text-[11px] text-[#6B6860]">
                        * REQUIRED FIELDS
                      </span>

                      <MagneticButton magneticRadius={50} magneticStrength={0.25}>
                        <button
                          type="submit"
                          disabled={status === 'loading'}
                          className="inline-flex items-center space-x-3 rounded-full bg-[#E05A38] px-8 py-4 font-mono text-xs font-semibold tracking-wider text-[#F6F3EC] uppercase transition-all hover:bg-[#F06846] disabled:opacity-50"
                        >
                          <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                          <Send className="h-3.5 w-3.5" />
                        </button>
                      </MagneticButton>
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Direct Contact Info */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            {/* Email Card */}
            <div className="rounded-xl bg-[#141311] border border-white/[0.08] p-8 space-y-4">
              <span className="font-mono text-xs text-[#E05A38] uppercase tracking-wider block">
                DIRECT EMAIL
              </span>
              <h3 className="font-serif text-2xl text-[#F6F3EC]">Send an Email</h3>
              <p className="font-sans text-xs text-[#9E9B91] leading-relaxed">
                Feel free to email me directly about career opportunities, projects, or questions.
              </p>

              <div className="pt-2">
                <button
                  onClick={copyEmail}
                  className="w-full flex items-center justify-between rounded-lg bg-[#0E0D0B] border border-white/[0.08] p-3 font-mono text-xs text-[#F6F3EC] hover:border-[#E05A38] transition-colors"
                >
                  <span className="truncate">Onkarnanvare9@gmail.com</span>
                  {copied ? (
                    <span className="text-emerald-400 font-bold">COPIED!</span>
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#9E9B91]" />
                  )}
                </button>
              </div>
            </div>

            {/* Details Card */}
            <div className="rounded-xl bg-[#141311] border border-white/[0.08] p-8 space-y-4 font-mono text-xs">
              <span className="text-[#E05A38] uppercase tracking-wider block">CONTACT DETAILS</span>
              <div className="space-y-3 text-[#9E9B91]">
                <div className="flex items-center justify-between border-b border-white/[0.04] pb-2">
                  <span className="flex items-center space-x-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#E05A38]" />
                    <span>LOCATION</span>
                  </span>
                  <span className="text-[#F6F3EC]">Pune, India</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/[0.04] pb-2">
                  <span className="flex items-center space-x-1.5">
                    <Phone className="h-3.5 w-3.5 text-[#E05A38]" />
                    <span>PHONE</span>
                  </span>
                  <a href="tel:+919075149284" className="text-[#F6F3EC] hover:text-[#E05A38] transition-colors">
                    +91-9075149284
                  </a>
                </div>
                <div className="flex items-center justify-between border-b border-white/[0.04] pb-2">
                  <span className="flex items-center space-x-1.5">
                    <Github className="h-3.5 w-3.5 text-[#E05A38]" />
                    <span>GITHUB</span>
                  </span>
                  <a
                    href="https://github.com/portfolio0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F6F3EC] hover:text-[#E05A38] transition-colors"
                  >
                    portfolio0
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center space-x-1.5">
                    <Linkedin className="h-3.5 w-3.5 text-[#E05A38]" />
                    <span>LINKEDIN</span>
                  </span>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F6F3EC] hover:text-[#E05A38] transition-colors"
                  >
                    Profile
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
