import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, GraduationCap, Briefcase, FileDown, Globe2, Phone, Mail, MapPin, Sparkles, BookOpen } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ProfilePortrait } from '@/components/ui/ProfilePortrait';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About — Onkar Nanavare',
  description: 'Full Stack Developer from Pune with experience in React, React Native, Node.js, PHP, and MySQL.',
};

const EXPERIENCE = [
  {
    role: 'Full Stack Developer',
    company: 'GharPey · Pune',
    period: 'Jan 2026 — Jul 2026',
    description:
      'As a Full Stack Developer at GharPey, I worked on a society-based grocery platform across web, backend, database, admin, and mobile features.',
    bullets: [
      'Built and updated frontend and mobile screens.',
      'Developed PHP REST APIs.',
      'Worked with MySQL database tables and queries.',
      'Worked on product catalog, cart, checkout, and order functionality.',
      'Worked on admin features for products, shops, orders, and users.',
      'Fixed bugs and implemented new features based on real requirements.',
    ],
    technologies: ['PHP', 'MySQL', 'React Native', 'JavaScript', 'REST APIs', 'HTML', 'CSS'],
  },
];

const LEARNING_TRACKS = [
  {
    title: 'MERN Stack',
    context: 'Self-learning and projects',
    details: 'Building full-stack web applications with MongoDB, Express.js, React, and Node.js.',
  },
  {
    title: 'PHP & MySQL',
    context: 'Professional and project experience',
    details: 'Writing REST APIs, database queries, and managing schema relationships.',
  },
  {
    title: 'React Native',
    context: 'Production project experience',
    details: 'Building cross-platform mobile user interfaces connected to backend APIs.',
  },
];

const LANGUAGES = [
  { name: 'Marathi', proficiency: 'Native' },
  { name: 'Hindi', proficiency: 'Fluent' },
  { name: 'English', proficiency: 'Fluent' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen py-10 sm:py-16 px-6 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Top Header: Bio on Left, Photo on Right */}
        <div className="border-b border-white/[0.08] pb-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Bio */}
            <div className="md:col-span-7 lg:col-span-7 space-y-6">
              <div className="flex items-center space-x-3 font-mono text-xs text-[#E05A38]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E05A38]" />
                <span className="uppercase tracking-widest">ABOUT ME</span>
              </div>

              <h1 className="font-serif fluid-display-1 font-normal text-[#F6F3EC] leading-[1.02] tracking-tight">
                A little about me
              </h1>

              <div className="space-y-4 font-sans text-base sm:text-lg text-[#9E9B91] leading-relaxed max-w-xl">
                <p>
                  I&apos;m Onkar, a Full Stack Developer from Pune. I enjoy building web and mobile applications and learning by working on real projects.
                </p>
                <p>
                  I have experience working with React, React Native, PHP, MySQL, Node.js, and MongoDB. As a Full Stack Developer at GharPey, I worked on real product features across the frontend, backend, database, admin panel, and mobile application.
                </p>
                <p>
                  I&apos;m currently focused on improving my MERN stack skills and becoming a stronger full-stack developer.
                </p>
              </div>

              {/* Currently Box */}
              <div className="rounded-xl bg-[#141311] border border-white/[0.08] p-5 space-y-2 max-w-xl">
                <div className="flex items-center space-x-2 font-mono text-xs text-[#E05A38] uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Currently</span>
                </div>
                <p className="font-sans text-sm text-[#F6F3EC] leading-relaxed">
                  Learning and building with the MERN stack, while improving my skills in backend development, APIs, databases, and React Native.
                </p>
              </div>

              {/* Contact Chips & Resume */}
              <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs text-[#9E9B91]">
                <span className="flex items-center space-x-1.5 rounded-full bg-[#141311] border border-white/[0.08] px-3.5 py-1.5 text-[#F6F3EC]">
                  <MapPin className="h-3.5 w-3.5 text-[#E05A38]" />
                  <span>Pune, India</span>
                </span>
                <a
                  href="mailto:Onkarnanvare9@gmail.com"
                  className="flex items-center space-x-1.5 rounded-full bg-[#141311] border border-white/[0.08] px-3.5 py-1.5 text-[#F6F3EC] hover:border-[#E05A38] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#E05A38]" />
                  <span>Onkarnanvare9@gmail.com</span>
                </a>
                <a
                  href="tel:+919075149284"
                  className="flex items-center space-x-1.5 rounded-full bg-[#141311] border border-white/[0.08] px-3.5 py-1.5 text-[#F6F3EC] hover:border-[#E05A38] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E05A38]" />
                  <span>+91-9075149284</span>
                </a>
                <a
                  href="/resume.pdf"
                  download="Onkar_Nanavare_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 rounded-full bg-[#E05A38] text-[#F6F3EC] px-4 py-1.5 hover:bg-[#F06846] transition-colors font-semibold"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            {/* Right Profile Portrait */}
            <div className="md:col-span-5 lg:col-span-5 flex justify-center md:justify-end pt-6 md:pt-0">
              <ProfilePortrait size="md" showStatus={false} />
            </div>
          </div>
        </div>

        {/* Experience Section */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 pt-8 border-t border-white/[0.08]">
          <div className="md:col-span-4 space-y-3">
            <span className="font-mono text-xs text-[#E05A38] uppercase tracking-widest">
              WHERE I HAVE WORKED
            </span>
            <h2 className="font-serif text-3xl text-[#F6F3EC]">
              Experience
            </h2>
          </div>

          <div className="md:col-span-8 space-y-8">
            {EXPERIENCE.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#141311] border border-white/[0.08] p-8 space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-4 font-mono text-xs">
                  <div className="flex items-center space-x-2">
                    <Briefcase className="h-4 w-4 text-[#E05A38]" />
                    <span className="text-[#F6F3EC] font-bold text-base">{item.role}</span>
                  </div>
                  <span className="text-[#E05A38] font-bold">{item.period}</span>
                </div>

                <div className="space-y-4">
                  <div className="font-mono text-xs text-[#9E9B91]">
                    Company: <strong className="text-[#F6F3EC] font-medium">{item.company}</strong>
                  </div>

                  <p className="font-sans text-sm text-[#9E9B91] leading-relaxed">
                    {item.description}
                  </p>

                  <ul className="space-y-2 pt-2 font-sans text-sm text-[#9E9B91]">
                    {item.bullets.map((point, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="text-[#E05A38] font-mono mt-0.5">›</span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-white/[0.04] flex flex-wrap gap-2">
                    {item.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded bg-[#0C0B0A] border border-white/[0.06] px-2.5 py-1 font-mono text-xs text-[#C4C0B5]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 pt-16 border-t border-white/[0.08]">
          <div className="md:col-span-4 space-y-3">
            <span className="font-mono text-xs text-[#E05A38] uppercase tracking-widest">
              QUALIFICATIONS
            </span>
            <h2 className="font-serif text-3xl text-[#F6F3EC]">
              Education
            </h2>
          </div>

          <div className="md:col-span-8">
            <div className="rounded-xl bg-[#141311] border border-white/[0.08] p-8 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-4 font-mono text-xs">
                <div className="flex items-center space-x-2.5">
                  <GraduationCap className="h-4 w-4 text-[#E05A38]" />
                  <span className="text-[#F6F3EC] font-bold text-base sm:text-lg">
                    Bachelor of Computer Applications (BCA)
                  </span>
                </div>
                <span className="text-[#9E9B91] font-bold">2021 — 2024</span>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#9E9B91]">Solapur University</span>
                  <span className="rounded bg-[#1C1B18] px-3 py-1 text-emerald-400 font-bold border border-emerald-500/20">
                    Score: 66.41%
                  </span>
                </div>

                <p className="font-sans text-sm text-[#9E9B91] leading-relaxed">
                  Studied software development, databases, web technologies, programming, and computer science fundamentals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Learning & Practice Section */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 pt-16 border-t border-white/[0.08]">
          <div className="md:col-span-4 space-y-3">
            <span className="font-mono text-xs text-[#E05A38] uppercase tracking-widest">
              HANDS-ON
            </span>
            <h2 className="font-serif text-3xl text-[#F6F3EC]">
              Learning &amp; Practice
            </h2>
          </div>

          <div className="md:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {LEARNING_TRACKS.map((track, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-[#141311] border border-white/[0.08] p-6 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <BookOpen className="h-4 w-4 text-[#E05A38]" />
                      <span className="font-serif text-lg text-[#F6F3EC]">{track.title}</span>
                    </div>
                    <span className="font-mono text-[11px] text-[#E05A38] block">
                      {track.context}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-[#9E9B91] leading-relaxed border-t border-white/[0.04] pt-2">
                    {track.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Languages Section */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 pt-16 border-t border-white/[0.08]">
          <div className="md:col-span-4 space-y-3">
            <span className="font-mono text-xs text-[#E05A38] uppercase tracking-widest">
              COMMUNICATION
            </span>
            <h2 className="font-serif text-3xl text-[#F6F3EC]">
              Languages
            </h2>
          </div>

          <div className="md:col-span-8">
            <div className="grid grid-cols-3 gap-4">
              {LANGUAGES.map((lang, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-[#141311] border border-white/[0.08] p-5 space-y-1 text-center sm:text-left"
                >
                  <div className="flex items-center space-x-2">
                    <Globe2 className="h-4 w-4 text-[#E05A38]" />
                    <span className="font-serif text-base text-[#F6F3EC]">{lang.name}</span>
                  </div>
                  <span className="font-mono text-xs text-[#9E9B91] block pt-1">
                    {lang.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Banner */}
        <div className="rounded-2xl bg-[#141311] border border-white/[0.1] p-10 sm:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <span className="font-mono text-xs text-[#E05A38] uppercase">GET IN TOUCH</span>
            <h3 className="font-serif text-3xl text-[#F6F3EC]">
              Have an opportunity or just want to connect?
            </h3>
            <p className="font-sans text-sm text-[#9E9B91] max-w-md">
              I&apos;m always happy to talk about development, interesting projects, and new opportunities.
            </p>
          </div>

          <MagneticButton magneticRadius={60} magneticStrength={0.3}>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 rounded-full bg-[#E05A38] text-[#F6F3EC] px-8 py-4 font-mono text-xs font-semibold tracking-wider uppercase hover:bg-[#F06846] transition-colors"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
