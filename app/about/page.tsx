"use strict";

export const dynamic = "force-dynamic";

import { getOrganizerSession } from "@/lib/auth";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  Database,
  FileCheck,
  FolderX,
  Layers,
  MailQuestion,
  QrCode,
  ShieldCheck,
  Sparkles,
  Users,
  XCircle,
  Zap,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Why We Built CertDrop",
  description:
    "Learn why community leaders and student ambassadors use CertDrop to eliminate Canva mail-merges and Google Drive permission headaches with on-the-fly vector certificates and instant QR verification.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About CertDrop — The Modern Certificate Distribution Engine",
    description:
      "Built by organizers, for organizers. Discover how CertDrop eliminates manual certificate distribution with on-the-fly vector rendering and instant verification.",
  },
};

export default async function AboutPage() {
  const session = await getOrganizerSession();

  return (
    <div className="flex-1 bg-slate-50 dark:bg-zinc-950 min-h-screen flex flex-col justify-between">
      {/* Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-zinc-800/60 dark:bg-zinc-950/85">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <img
              src="/logo-dark.png"
              alt="CertDrop Logo"
              className="h-9 w-auto object-contain"
            />
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/verify"
              className="text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            >
              Verify Certificate
            </Link>
            <Link
              href={session ? "/dashboard" : "/login"}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-all active:scale-[0.98]"
            >
              {session ? "Organizer Dashboard" : "Sign In"}
              <ChevronRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-16 sm:px-6 lg:px-8 space-y-20">
        {/* Header Hero */}
        <div className="relative text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-2xs dark:border-blue-900/40 dark:bg-blue-950/40 dark:text-blue-300">
            <Sparkles className="h-3.5 w-3.5" />
            The Origin of CertDrop
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50 sm:text-6xl sm:leading-[1.12]">
            Built by organizers,{" "}
            <span className="font-cinzel tracking-normal underline decoration-blue-500 decoration-wavy decoration-2 underline-offset-8">
              for organizers.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-600 dark:text-zinc-300 leading-relaxed font-inter">
            CertDrop exists for one singular purpose: to permanently fix the most painful, chaotic chore of running student events, hackathons, and workshops — certificate distribution.
          </p>

          {/* Quick Metrics Bar */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl border border-slate-200/70 bg-white p-4 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/60">
              <span className="block text-2xl font-extrabold text-blue-600 dark:text-blue-400">1 Link</span>
              <span className="text-xs text-slate-500 dark:text-zinc-400">Self-Serve Claim Portal</span>
            </div>
            <div className="rounded-xl border border-slate-200/70 bg-white p-4 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/60">
              <span className="block text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">0 KB</span>
              <span className="text-xs text-slate-500 dark:text-zinc-400">Wasted PDF Storage</span>
            </div>
            <div className="rounded-xl border border-slate-200/70 bg-white p-4 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/60">
              <span className="block text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">&lt; 2 min</span>
              <span className="text-xs text-slate-500 dark:text-zinc-400">Full Event Setup</span>
            </div>
            <div className="rounded-xl border border-slate-200/70 bg-white p-4 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/60">
              <span className="block text-2xl font-extrabold text-amber-600 dark:text-amber-400">100%</span>
              <span className="text-xs text-slate-500 dark:text-zinc-400">Tamper-Proof QR Verify</span>
            </div>
          </div>
        </div>

        {/* Side-by-Side Comparison: The Old Way vs The CertDrop Way */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-zinc-50">
              Why the traditional workflow was broken
            </h2>
            <p className="text-sm text-slate-500 dark:text-zinc-400 max-w-xl mx-auto">
              Every college lead, GDG ambassador, or club coordinator has suffered through this process:
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* The Old Manual Way */}
            <div className="rounded-2xl border border-red-200/70 bg-red-50/20 p-6 sm:p-8 dark:border-red-950/40 dark:bg-red-950/10 space-y-5">
              <div className="flex items-center gap-2.5 text-red-600 dark:text-red-400 font-bold text-base">
                <XCircle className="h-5 w-5" />
                The Frustrating Old Way
              </div>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-300 font-inter">
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>Canva & Mail Merge Nightmare:</strong> Hours spent exporting 200+ individual PDF files that choke your laptop and browser.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FolderX className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>Google Drive Permission Hell:</strong> Uploading heavy folders, hitting storage quotas, and managing link access permissions.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MailQuestion className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>Endless Support Inbox:</strong> Days spent fielding messages: <em>&quot;I didn&apos;t get my link&quot;</em> or <em>&quot;My name has a typo, please regenerate.&quot;</em></span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                  <span><strong>Zero Authenticity:</strong> Static PDFs can be easily Photoshopped with no way for recruiters or LinkedIn reviewers to verify them.</span>
                </li>
              </ul>
            </div>

            {/* The CertDrop Way */}
            <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/20 p-6 sm:p-8 dark:border-emerald-950/50 dark:bg-emerald-950/10 space-y-5">
              <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400 font-bold text-base">
                <CheckCircle2 className="h-5 w-5" />
                The CertDrop Way
              </div>
              <ul className="space-y-3.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-300 font-inter">
                <li className="flex items-start gap-2.5">
                  <Zap className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>1 Template + 1 CSV Upload:</strong> Upload your base certificate PNG and drag text fields to position them visually in under 2 minutes.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Database className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Zero Storage Waste:</strong> We don&apos;t store 1,000 PDFs. Vector PDFs are synthesized on the fly when the participant clicks download.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Users className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>1 Shareable Self-Service Link:</strong> Participants search their own email, see an immediate visual preview, and download their official PDF.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <QrCode className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Tamper-Proof Verification:</strong> Every document has an unforgeable serial and QR code verifiable by anyone at <code>/verify</code>.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Our Engineering Principles */}
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-zinc-50">
              Our Core Engineering Principles
            </h2>
            <p className="text-sm text-slate-500 dark:text-zinc-400">
              Clean architecture designed to respect both organizer and participant time.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 mb-4">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                1. On-Demand Vector Synthesis
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-zinc-400 leading-relaxed font-inter">
                Pre-generating thousands of static PDF files is archaic and expensive. Our engine overlays crisp vectors onto your high-res template on the fly in sub-300ms.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-400 mb-4">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                2. Prestigious Typography Standards
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-zinc-400 leading-relaxed font-inter">
                No ugly default fonts or illegible cursive scripts. We support Cormorant Garamond for student names, Cinzel for headings, and Inter for technical details.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400 mb-4">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                3. Permanent Public Registry
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-zinc-400 leading-relaxed font-inter">
                Certificates shouldn&apos;t just be pieces of paper; they are proof of skill. Recruiters and admissions officers can verify any CertDrop document in seconds.
              </p>
            </div>
          </div>
        </div>

        {/* High-Impact Visual CTA Card */}
        <div className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-8 sm:p-14 text-white shadow-2xl">
          {/* Subtle Ambient Radial Lighting */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -mb-12 -ml-12 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
              Ready for your next event?
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight sm:leading-tight">
              Start distributing verified certificates in under{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-teal-300">
                2 minutes.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg mx-auto font-inter">
              Join dozens of GDG leaders, hackathon hosts, and campus coordinators who never have to answer a &quot;where is my certificate?&quot; email again.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={session ? "/dashboard" : "/login"}
                className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition-all active:scale-[0.98]"
              >
                {session ? "Open Organizer Dashboard" : "Create Free Account"}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/verify"
                className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-7 py-4 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition-all active:scale-[0.98]"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Test Verification Registry
              </Link>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> No credit card needed
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Free for student chapters
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Vector PDF export
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-zinc-500">
          <div>
            © {new Date().getFullYear()} CertDrop. Designed for community leaders, hackathons, and student chapters.
          </div>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-slate-700 dark:hover:text-zinc-300">Home</Link>
            <span className="text-slate-300 dark:text-zinc-800">•</span>
            <Link href="/about" className="hover:text-slate-700 dark:hover:text-zinc-300">About</Link>
            <span className="text-slate-300 dark:text-zinc-800">•</span>
            <Link href="/verify" className="hover:text-slate-700 dark:hover:text-zinc-300">Verification Registry</Link>
            <span className="text-slate-300 dark:text-zinc-800">•</span>
            <Link href={session ? "/dashboard" : "/login"} className="hover:text-slate-700 dark:hover:text-zinc-300">Ambassador Portal</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
