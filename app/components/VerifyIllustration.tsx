"use client";

import React from "react";

export default function VerifyIllustration({ className = "w-full max-w-[340px] sm:max-w-[400px] h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* --- BACKGROUND ACCENTS --- */}
      {/* Floating Mini Chart Card */}
      <rect x="58" y="24" width="36" height="26" rx="5" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" className="dark:fill-zinc-800 dark:stroke-zinc-700" />
      <rect x="65" y="38" width="4" height="8" rx="1.5" fill="#f59e0b" />
      <rect x="73" y="32" width="4" height="14" rx="1.5" fill="#ec4899" />
      <rect x="81" y="28" width="4" height="18" rx="1.5" fill="#0ea5e9" />

      {/* Floating Certificate / Document Background */}
      <g opacity="0.9">
        <path
          d="M165 30 H235 C238 30 240 32 240 35 V88 C240 91 238 93 235 93 H165 C162 93 160 91 160 88 V35 C160 32 162 30 165 30 Z"
          fill="#ffffff"
          stroke="#e2e8f0"
          strokeWidth="1.5"
          className="dark:fill-zinc-850 dark:stroke-zinc-700"
        />
        {/* Folded Corner */}
        <path d="M228 30 V42 H240 Z" fill="#e2e8f0" className="dark:fill-zinc-700" />
        {/* Document lines */}
        <line x1="172" y1="48" x2="215" y2="48" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" className="dark:stroke-zinc-600" />
        <line x1="172" y1="58" x2="228" y2="58" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" className="dark:stroke-zinc-700" />
        <line x1="172" y1="67" x2="205" y2="67" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" className="dark:stroke-zinc-700" />
        {/* Mini verified seal */}
        <circle cx="225" cy="78" r="7" fill="#10b981" />
        <path d="M222 78 L224 80 L228 76" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* --- DESK CHAIR & PERSON --- */}
      {/* Chair Backrest */}
      <path
        d="M48 68 C48 62 53 58 60 58 H82 C88 58 92 62 91 68 L84 125 C83 129 79 132 75 132 H65 C60 132 56 129 55 125 Z"
        fill="#1e293b"
        className="dark:fill-zinc-800"
      />

      {/* Person Torso & Arms */}
      {/* Left/Back Arm */}
      <path d="M78 112 L72 138" stroke="#e09f67" strokeWidth="16" strokeLinecap="round" />
      
      {/* Shirt Torso (Teal/Cyan) */}
      <path
        d="M62 108 C62 95 72 88 88 88 H126 C140 88 152 96 154 110 L160 155 H60 Z"
        fill="#0284c7"
      />
      {/* Shirt Collar */}
      <path d="M98 88 C102 96 114 96 118 88 Z" fill="#0369a1" />

      {/* Reaching Right Arm */}
      <path
        d="M145 106 Q178 120 215 104"
        stroke="#e09f67"
        strokeWidth="15"
        strokeLinecap="round"
        fill="none"
      />
      {/* Hand pointing to tools */}
      <ellipse cx="218" cy="103" rx="7" ry="5.5" transform="rotate(-15 218 103)" fill="#e09f67" />

      {/* Head, Neck, Face & Hair */}
      <rect x="98" y="70" width="16" height="22" rx="4" fill="#d97706" />
      {/* Head base */}
      <ellipse cx="118" cy="62" rx="17" ry="19" fill="#e09f67" />
      {/* Hair (Black, stylized quiff) */}
      <path
        d="M102 56 C102 40 114 32 128 32 C138 32 144 38 142 46 C139 46 135 48 135 52 C135 56 138 58 134 62 C130 58 126 58 122 62 C116 56 108 58 102 56 Z"
        fill="#0f172a"
        className="dark:fill-zinc-950"
      />
      {/* Glasses (Thick dark frames) */}
      <rect x="115" y="55" width="13" height="10" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" className="dark:stroke-zinc-950" />
      <rect x="131" y="55" width="8" height="10" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" className="dark:stroke-zinc-950" />
      <line x1="128" y1="60" x2="131" y2="60" stroke="#0f172a" strokeWidth="2.5" className="dark:stroke-zinc-950" />
      {/* Smile */}
      <path d="M125 72 Q131 76 137 72" stroke="#92400e" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* --- LAPTOP & COFFEE WORKSTATION --- */}
      {/* Coffee Mug (Yellow/Amber) */}
      <rect x="42" y="130" width="22" height="25" rx="4" fill="#f59e0b" />
      <path d="M42 135 H34 C31 135 29 138 29 141 C29 146 31 149 34 149 H42" stroke="#f59e0b" strokeWidth="3" fill="none" />
      {/* Coffee Steam */}
      <path d="M48 123 Q52 118 48 113" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" fill="none" className="dark:stroke-zinc-600" />
      <path d="M55 125 Q59 120 55 115" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" fill="none" className="dark:stroke-zinc-600" />

      {/* Magenta/Hot Pink Laptop Base & Open Screen */}
      {/* Screen Back & Frame */}
      <polygon
        points="162,154 268,154 250,96 172,96"
        fill="#e11d48"
      />
      <polygon
        points="165,152 264,152 248,100 174,100"
        fill="#f43f5e"
      />
      {/* Laptop White Logo Dot */}
      <circle cx="211" cy="126" r="6.5" fill="#ffffff" />
      {/* Laptop Base/Keyboard Deck */}
      <polygon
        points="148,155 278,155 284,161 142,161"
        fill="#be123c"
      />

      {/* --- VECTOR DESIGN & VERIFICATION GRAPHICS --- */}
      {/* Bezier Curve Handle Lines */}
      <path
        d="M210 65 Q235 28 265 65"
        stroke="#f59e0b"
        strokeWidth="2.5"
        fill="none"
      />
      {/* Bezier Tangent Handle */}
      <line x1="210" y1="65" x2="265" y2="65" stroke="#0f172a" strokeWidth="1.2" strokeDasharray="3 3" className="dark:stroke-zinc-400" />
      <rect x="207" y="62" width="6" height="6" fill="#0f172a" className="dark:fill-zinc-200" />
      <rect x="262" y="62" width="6" height="6" fill="#0f172a" className="dark:fill-zinc-200" />
      <circle cx="237" cy="46" r="3" fill="#f59e0b" />

      {/* Vector Pen Tool Nib */}
      <g transform="translate(225, 68) rotate(45)">
        <path d="M0 0 L14 14 L8 28 L-8 28 L-14 14 Z" fill="#0f172a" className="dark:fill-zinc-100" />
        <circle cx="0" cy="18" r="2.5" fill="#ffffff" className="dark:fill-zinc-900" />
        <line x1="0" y1="0" x2="0" y2="18" stroke="#ffffff" strokeWidth="1.2" className="dark:stroke-zinc-900" />
        <rect x="-6" y="28" width="12" height="14" rx="2" fill="#334155" className="dark:fill-zinc-400" />
      </g>

      {/* Overlapping Color Circles (Cyan, Magenta, Yellow) */}
      <g transform="translate(290, 85)">
        <circle cx="16" cy="14" r="16" fill="#06b6d4" opacity="0.85" />
        <circle cx="36" cy="14" r="16" fill="#ec4899" opacity="0.85" />
        <circle cx="26" cy="30" r="16" fill="#f59e0b" opacity="0.85" />

        {/* Selection Bounding Box */}
        <rect x="-6" y="-6" width="64" height="58" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" fill="none" className="dark:stroke-zinc-600" />
        <rect x="-9" y="-9" width="6" height="6" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
        <rect x="55" y="-9" width="6" height="6" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
        <rect x="-9" y="49" width="6" height="6" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
        <rect x="55" y="49" width="6" height="6" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />

        {/* Pointer Cursor Arrow */}
        <path
          d="M48 42 L62 56 L55 58 L59 67 L54 69 L50 60 L44 64 Z"
          fill="#0f172a"
          stroke="#ffffff"
          strokeWidth="1.5"
          className="dark:fill-zinc-100 dark:stroke-zinc-900"
        />
      </g>

      {/* Micro Selection Frame in Top Right */}
      <rect x="295" y="24" width="22" height="16" rx="2" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="2 2" fill="none" className="dark:stroke-zinc-600" />
      <circle cx="300" cy="32" r="5" fill="#0ea5e9" />

      {/* --- SOLID DESK BASE LINE --- */}
      <rect x="10" y="160" width="400" height="6" rx="3" fill="#0f172a" className="dark:fill-blue-500" />
      {/* Decorative colored strip under desk */}
      <rect x="365" y="169" width="7" height="6" fill="#0ea5e9" />
      <rect x="365" y="175" width="7" height="6" fill="#ec4899" />
      <rect x="365" y="181" width="7" height="6" fill="#f59e0b" />
    </svg>
  );
}
