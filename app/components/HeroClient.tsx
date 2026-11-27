"use client";

import { Award, CheckCircle2, ChevronRight, FileCheck, Layers, QrCode, Search, ShieldCheck, Sparkles, Upload, Users } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

interface HeroClientProps {
  hasSession: boolean;
}

export default function HeroClient({ hasSession }: HeroClientProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <div className="relative overflow-hidden py-16 sm:py-24 flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8">
      {/* Background Subtle Watermark & Grid */}
      <div className="absolute inset-0 -z-10 pointer-events-none select-none">
        {/* Soft atmospheric gradients */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-gradient-to-b from-blue-500/10 via-indigo-500/5 to-transparent blur-[100px] dark:from-blue-600/10 dark:via-indigo-600/5" />
        <div className="absolute top-[35%] -left-[15%] w-[450px] h-[450px] rounded-full bg-slate-300/20 blur-[120px] dark:bg-zinc-800/20" />
        <div className="absolute bottom-[-10%] -right-[10%] w-[500px] h-[500px] rounded-full bg-blue-400/10 blur-[130px] dark:bg-blue-900/10" />

        {/* Crisp grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_40%,#000_65%,transparent_100%)] opacity-60 dark:bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] dark:opacity-30" />

        {/* Certificate Decorative Seal Watermark (SVG Outline) */}
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] text-slate-300/30 dark:text-zinc-800/20"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
        >
          <circle cx="100" cy="100" r="92" strokeDasharray="3 3" />
          <circle cx="100" cy="100" r="82" />
          <circle cx="100" cy="100" r="70" strokeDasharray="1 3" />
          <polygon points="100,20 120,60 165,65 130,98 140,145 100,122 60,145 70,98 35,65 80,60" opacity="0.3" />
        </svg>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-5xl text-center space-y-12"
      >
        {/* Top Eyebrow Badge */}
        <motion.div variants={itemVariants} className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20" />
            <span>Built for Student Chapters, GDGs, & Tech Ambassadors</span>
          </div>
        </motion.div>

        {/* Main Headline & Supporting Paragraph */}
        <div className="space-y-6 max-w-3xl mx-auto">
          <motion.h1
            variants={itemVariants}
            className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50 sm:text-6xl sm:leading-[1.12]"
          >
            The simplest way to issue & verify{" "}
            <span className="font-cinzel tracking-normal text-slate-900 dark:text-white underline decoration-blue-500 decoration-wavy decoration-2 underline-offset-8">
              event certificates
            </span>
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="mx-auto max-w-2xl text-base sm:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed"
          >
            Stop fighting with Canva mail-merges and manual Google Drive uploads. Upload your base design once, import your attendee CSV, and give participants a single link to find, preview, and download their verified PDF.
          </motion.p>
        </div>

        {/* Action Buttons & Micro Social-Proof */}
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href={hasSession ? "/dashboard" : "/login"}
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-blue-500 transition-all active:scale-[0.98]"
            >
              {hasSession ? "Open Organizer Dashboard" : "Start Distributing Free"}
              <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              href="/verify"
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-xs hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 transition-all active:scale-[0.98]"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Verify a Certificate Code
            </Link>
          </div>
          <p className="text-xs text-slate-500 dark:text-zinc-500">
            No credit card required • Zero cloud storage waste • Instant vector rendering
          </p>
        </motion.div>

        {/* Realistic Certificate Showcase Mockup */}
        <motion.div
          variants={itemVariants}
          className="relative mx-auto max-w-4xl pt-4"
        >
          {/* Subtle Glow behind Certificate */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/15 via-indigo-500/10 to-teal-500/15 blur-2xl -z-10 rounded-3xl" />

          {/* Certificate Canvas Card */}
          <div className="relative rounded-2xl border border-slate-200/90 bg-white/95 p-3 shadow-xl backdrop-blur-sm sm:p-5 dark:border-zinc-800 dark:bg-zinc-900/90">
            {/* Inner Certificate Frame with Guilloché Border Effect */}
            <div className="relative rounded-xl border-2 border-slate-200 bg-gradient-to-b from-amber-50/40 via-white to-amber-50/20 p-6 sm:p-10 text-center dark:border-zinc-800 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
              {/* Corner Ornaments */}
              <div className="absolute top-3 left-3 h-5 w-5 border-t-2 border-l-2 border-slate-400 dark:border-zinc-600" />
              <div className="absolute top-3 right-3 h-5 w-5 border-t-2 border-r-2 border-slate-400 dark:border-zinc-600" />
              <div className="absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-slate-400 dark:border-zinc-600" />
              <div className="absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-slate-400 dark:border-zinc-600" />

              {/* Certificate Header in Cinzel */}
              <div className="space-y-1 mb-6">
                <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 mb-2">
                  <Award className="h-5 w-5" />
                </div>
                <p className="font-cinzel text-xs font-semibold tracking-widest text-slate-500 uppercase dark:text-zinc-400">
                  Certificate of Achievement
                </p>
                <p className="text-[11px] text-slate-400 dark:text-zinc-500 font-inter">
                  This official document confirms that
                </p>
              </div>

              {/* Recipient Name in Prestigious Cormorant Garamond Serif */}
              <div className="py-2 mb-3">
                <h3 className="font-cormorant text-3xl sm:text-5xl font-semibold text-slate-900 dark:text-zinc-100 tracking-wide">
                  Eleanor Vance
                </h3>
                <div className="mx-auto mt-2 h-[1px] w-48 bg-gradient-to-r from-transparent via-slate-300 to-transparent dark:via-zinc-700" />
              </div>

              {/* Event Description in Clean Inter */}
              <p className="mx-auto max-w-lg text-xs sm:text-sm text-slate-600 dark:text-zinc-300 font-inter leading-relaxed mb-6">
                has successfully participated in the <span className="font-semibold text-slate-900 dark:text-zinc-100">National Developer Summit & Hackathon</span>, completing workshops on cloud computing, API architecture, and modern application development.
              </p>

              {/* Certificate Footer Details */}
              <div className="mt-8 pt-4 border-t border-slate-100 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
                {/* Issue Date */}
                <div>
                  <span className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Date Issued</span>
                  <span className="text-xs font-medium text-slate-700 dark:text-zinc-300">November 27, 2026</span>
                </div>

                {/* Verification Badge */}
                <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 border border-emerald-200/60 dark:bg-emerald-950/30 dark:border-emerald-900/40">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    Official & Verified
                  </span>
                </div>

                {/* ID & QR Code Preview */}
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Certificate ID</span>
                    <span className="font-mono text-xs font-bold text-slate-800 dark:text-zinc-200">CD-8921-4FA3</span>
                  </div>
                  <div className="h-9 w-9 rounded-md border border-slate-200 bg-white p-1 flex items-center justify-center dark:border-zinc-700 dark:bg-zinc-800 shadow-2xs">
                    <QrCode className="h-7 w-7 text-slate-800 dark:text-zinc-200" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Feature Cards Grid ("Cards properly show") */}
        <motion.div
          variants={itemVariants}
          className="pt-10 grid gap-6 sm:grid-cols-3 text-left"
        >
          {/* Card 1 */}
          <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-md hover:border-slate-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 transition-all flex flex-col justify-between">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 mb-4 ring-1 ring-blue-500/10">
                <Upload className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                1. Single Template & CSV
              </h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400 leading-relaxed font-inter">
                Upload your blank certificate PNG once. Drag and position name, date, and ID placeholders visually. Then import your attendee list.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 font-medium">
              <span>Setup Time</span>
              <span className="font-semibold text-slate-700 dark:text-zinc-200">&lt; 2 minutes</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-md hover:border-slate-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 transition-all flex flex-col justify-between">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400 mb-4 ring-1 ring-indigo-500/10">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                2. Self-Serve Participant Portal
              </h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400 leading-relaxed font-inter">
                Give your attendees a single public link. They look up their name or email, see an immediate interactive preview, and download their PDF.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 font-medium">
              <span>Delivery Method</span>
              <span className="font-semibold text-slate-700 dark:text-zinc-200">1 Shared Link</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-md hover:border-slate-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 transition-all flex flex-col justify-between">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 mb-4 ring-1 ring-emerald-500/10">
                <QrCode className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                3. Tamper-Proof QR Verification
              </h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400 leading-relaxed font-inter">
                Every generated PDF embeds a cryptographically unique serial code and scannable QR code that links back to the official verification registry.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-zinc-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 font-medium">
              <span>Authenticity</span>
              <span className="font-semibold text-slate-700 dark:text-zinc-200">Direct Registry Match</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
