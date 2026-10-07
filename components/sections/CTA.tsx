'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function CTA() {
  const [copied, setCopied] = useState(false);
  const email = 'Onkarnanvare9@gmail.com';

  const copyEmail = () => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section className="relative py-28 sm:py-36 px-6 sm:px-8 lg:px-12 border-t border-white/[0.08] bg-[#0C0B0A] overflow-hidden">
      {/* Subtle background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(224,90,56,0.1)_0%,transparent_60%)]" />

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="rounded-2xl bg-[#141311] border border-white/[0.1] p-8 sm:p-14 lg:p-20 relative overflow-hidden">
          {/* Top Label */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-8 mb-12">
            <div className="flex items-center space-x-2 font-mono text-xs text-[#E05A38]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E05A38]" />
              <span className="uppercase tracking-widest">GET IN TOUCH</span>
            </div>

            <div className="font-mono text-xs text-[#9E9B91]">
              PUNE, INDIA · ONKAR NANAVARE
            </div>
          </div>

          {/* Center Call to Action Typography */}
          <div className="grid grid-cols-12 gap-8 items-end">
            <div className="col-span-12 lg:col-span-8 space-y-6">
              <h2 className="font-serif fluid-display-1 font-normal text-[#F6F3EC] leading-[1.05] tracking-tight">
                Have an opportunity or <br />
                <span className="italic font-light text-[#E05A38]">just want to connect?</span>
              </h2>

              <p className="font-sans text-base sm:text-lg text-[#9E9B91] max-w-xl leading-relaxed">
                I&apos;m always happy to talk about development, interesting projects, and new opportunities.
              </p>
            </div>

            {/* Actions */}
            <div className="col-span-12 lg:col-span-4 flex flex-col space-y-4 lg:items-end">
              <MagneticButton magneticRadius={70} magneticStrength={0.3}>
                <Link
                  href="/contact"
                  className="inline-flex items-center space-x-3 rounded-full bg-[#E05A38] px-8 py-4 text-xs font-mono font-semibold tracking-wider text-[#F6F3EC] uppercase transition-all duration-300 hover:bg-[#F06846] shadow-lg"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </MagneticButton>

              <button
                onClick={copyEmail}
                className="group inline-flex items-center space-x-2 font-mono text-xs text-[#9E9B91] hover:text-[#F6F3EC] transition-colors py-2 px-1 focus:outline-none"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-semibold">EMAIL COPIED: {email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#E05A38] group-hover:scale-110 transition-transform" />
                    <span>COPY EMAIL: <strong className="text-[#F6F3EC]">{email}</strong></span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
