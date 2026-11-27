"use client";

import { Award, CheckCircle2, Download, ExternalLink, Mail, Search, Share2, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getUrls } from "@/lib/utils/geturl";

interface CertificatePortalClientProps {
  event: {
    id: string;
    title: string;
    description: string;
    date: string | null;
    templateUrl: string;
    slug: string;
  };
  ambassador: {
    gid: string;
    name: string;
  };
}

export default function CertificatePortalClient({
  event,
  ambassador,
}: CertificatePortalClientProps) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [result, setResult] = useState<{
    participant: {
      name: string;
      email: string;
      college: string;
      registrationId?: string;
    };
    certificateCode: string;
    certificateIdSource?: string;
    classmates?: any[];
  } | null>(null);

  // Template settings for visual certificate preview
  const [settings, setSettings] = useState<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [naturalWidth, setNaturalWidth] = useState(1920);
  const [naturalHeight, setNaturalHeight] = useState(1080);
  const [previewWidth, setPreviewWidth] = useState(600);
  const [previewHeight, setPreviewHeight] = useState(337);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  // Fetch event template settings on mount
  useEffect(() => {
    async function loadEventSettings() {
      try {
        const res = await fetch(`/api/events/${event.id}`);
        if (res.ok) {
          const data = await res.json();
          if (data?.event?.templateSettings) {
            setSettings(data.event.templateSettings);
          }
        }
      } catch (e) {
        console.error("Failed to load event settings", e);
      }
    }
    loadEventSettings();
  }, [event.id]);

  // Read URL query params if email is passed in URL
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const urlEmail = params.get("email") || "";
      if (urlEmail.trim()) {
        setEmail(urlEmail.trim());
        performSearch(urlEmail.trim());
      }
    }
  }, [event.id]);

  // Scaler for canvas preview
  const updatePreviewSize = () => {
    if (containerRef.current) {
      const w = containerRef.current.clientWidth;
      setPreviewWidth(w);
      const ratio = w / naturalWidth;
      setPreviewHeight(naturalHeight * ratio);
    }
  };

  useEffect(() => {
    if (imageRef.current && imageRef.current.complete) {
      const img = imageRef.current;
      setNaturalWidth(img.naturalWidth || 1920);
      setNaturalHeight(img.naturalHeight || 1080);
      setIsImageLoaded(true);
    }
  }, [event.templateUrl]);

  useEffect(() => {
    if (isImageLoaded) {
      updatePreviewSize();
      window.addEventListener("resize", updatePreviewSize);
    }
    return () => window.removeEventListener("resize", updatePreviewSize);
  }, [isImageLoaded, naturalWidth, naturalHeight]);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    setNaturalWidth(e.currentTarget.naturalWidth || 1920);
    setNaturalHeight(e.currentTarget.naturalHeight || 1080);
    setIsImageLoaded(true);
  };

  const getCssFontFamily = (fontSetting?: string) => {
    if (!fontSetting) return "font-sans";
    const lower = fontSetting.toLowerCase();
    if (lower.includes("cinzel")) return "font-cinzel";
    if (lower.includes("cormorant") || lower.includes("garamond")) return "font-cormorant";
    if (lower.includes("playfair")) return "font-playfair";
    if (lower.includes("lora") || lower.includes("baskerville")) return "font-lora";
    if (lower.includes("montserrat")) return "font-montserrat";
    if (lower.includes("lato")) return "font-lato";
    if (lower.includes("inter")) return "font-inter";
    if (fontSetting.startsWith("Times")) return "font-cormorant";
    if (fontSetting.startsWith("Courier")) return "font-mono";
    return "font-sans";
  };

  const getCssFontWeight = (fontSetting?: string) => {
    if (!fontSetting) return "font-normal";
    const lower = fontSetting.toLowerCase();
    if (lower.includes("bold") || lower.includes("600") || lower.includes("700")) return "font-bold";
    if (lower.includes("medium") || lower.includes("500") || lower.includes("semibold")) return "font-semibold";
    return "font-normal";
  };

  const scale = previewWidth / naturalWidth;

  const performSearch = async (searchEmail: string) => {
    if (!searchEmail.trim()) return;
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const params = new URLSearchParams();
      params.append("email", searchEmail.trim().toLowerCase());

      const res = await fetch(`/api/events/${event.id}/search?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "No certificate found for this email address.");
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message || "No certificate found matching this email. Please check spelling.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(email);
  };

  return (
    <div className="space-y-8">
      {/* Verified Ambassador Header Card */}
      {ambassador.name && (
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-blue-50/80 to-indigo-50/80 p-4 border border-blue-200/60 dark:from-blue-950/20 dark:to-indigo-950/20 dark:border-blue-900/40">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                Official Ambassador Referral
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-zinc-100">
                {ambassador.name}{" "}
                {ambassador.gid && (
                  <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                    (GID: {ambassador.gid})
                  </span>
                )}
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Verified Event
          </span>
        </div>
      )}

      {/* Simplified Search Box - ONLY EMAIL INPUT */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-6 space-y-1">
          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-100">
            Claim Your Certificate
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
            Enter the registered email you used during the event to unlock and download your official credential.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
              Registered Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
              <input
                type="email"
                required
                placeholder="e.g. yourname@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-900 placeholder-slate-400 shadow-xs focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || !email.trim()}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white shadow-md shadow-blue-500/20 hover:bg-blue-500 transition-all disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <svg className="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Searching Registry...</span>
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                <span>Find My Certificate</span>
              </>
            )}
          </button>
        </form>

        {error && (
          <div className="mt-4 rounded-2xl bg-red-50 p-4 border border-red-200/80 text-xs sm:text-sm text-red-700 dark:bg-red-950/30 dark:border-red-900/40 dark:text-red-400">
            {error}
          </div>
        )}
      </div>

      {/* Found Certificate Result & Actions */}
      {result && (
        <div className="space-y-6 animate-fade-in">
          {/* Certificate Badge & Action Strip */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200/60 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900/40 mb-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Certificate Found &amp; Verified
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-zinc-50">
                  {result.participant.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  {result.participant.college} • <span className="font-mono">ID: {result.certificateCode}</span>
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`/api/certificates/${result.certificateCode}?download=true&email=${encodeURIComponent(result.participant.email)}&nameOrRegId=${encodeURIComponent(result.participant.registrationId || result.participant.name)}`}
                  className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
                <Link
                  href={`/verify?id=${result.certificateCode}&email=${encodeURIComponent(result.participant.email)}&nameOrRegId=${encodeURIComponent(result.participant.registrationId || result.participant.name)}`}
                  target="_blank"
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors"
                >
                  Verify
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
                <button
                  onClick={() => {
                    const portalUrl = `${window.location.origin}/certificate/${ambassador.gid || "official"}/${event.slug}?email=${encodeURIComponent(result.participant.email)}`;
                    navigator.clipboard.writeText(portalUrl);
                    setCopiedLink(true);
                    setTimeout(() => setCopiedLink(false), 2000);
                  }}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  {copiedLink ? "Copied Link!" : "Share Link"}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Live Canvas Preview */}
          {event.templateUrl && settings && (
            <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between mb-4 px-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Live Certificate Preview
                </span>
                <span className="text-xs text-slate-400">
                  Vector PDF rendered dynamically
                </span>
              </div>

              <div
                ref={containerRef}
                className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-zinc-800 select-none shadow-md"
                style={{ width: "100%", height: `${previewHeight}px` }}
              >
                <img
                  ref={imageRef}
                  src={event.templateUrl}
                  alt="Certificate Template"
                  onLoad={handleImageLoad}
                  className="absolute inset-0 w-full h-full object-contain"
                />

                {isImageLoaded && (
                  <>
                    {/* Name */}
                    {settings.name?.show !== false && (
                      <div
                        style={{
                          left: `${settings.name.x * scale}px`,
                          top: `${settings.name.y * scale}px`,
                          fontSize: `${settings.name.fontSize * scale}px`,
                          color: settings.name.color,
                        }}
                        className={`absolute whitespace-nowrap origin-top-left ${getCssFontFamily(settings.name.font)} ${getCssFontWeight(settings.name.font)}`}
                      >
                        {result.participant.name}
                      </div>
                    )}

                    {/* Email */}
                    {settings.email?.show !== false && (
                      <div
                        style={{
                          left: `${settings.email.x * scale}px`,
                          top: `${settings.email.y * scale}px`,
                          fontSize: `${settings.email.fontSize * scale}px`,
                          color: settings.email.color,
                        }}
                        className={`absolute whitespace-nowrap origin-top-left ${getCssFontFamily(settings.email.font)} ${getCssFontWeight(settings.email.font)}`}
                      >
                        {result.participant.email}
                      </div>
                    )}

                    {/* College */}
                    {settings.college?.show !== false && (
                      <div
                        style={{
                          left: `${settings.college.x * scale}px`,
                          top: `${settings.college.y * scale}px`,
                          fontSize: `${settings.college.fontSize * scale}px`,
                          color: settings.college.color,
                        }}
                        className={`absolute whitespace-nowrap origin-top-left ${getCssFontFamily(settings.college.font)} ${getCssFontWeight(settings.college.font)}`}
                      >
                        {result.participant.college}
                      </div>
                    )}

                    {/* Event Title */}
                    {settings.event?.show !== false && (
                      <div
                        style={{
                          left: `${settings.event.x * scale}px`,
                          top: `${settings.event.y * scale}px`,
                          fontSize: `${settings.event.fontSize * scale}px`,
                          color: settings.event.color,
                        }}
                        className={`absolute whitespace-nowrap origin-top-left ${getCssFontFamily(settings.event.font)} ${getCssFontWeight(settings.event.font)}`}
                      >
                        {event.title}
                      </div>
                    )}

                    {/* Date */}
                    {settings.date?.show !== false && (
                      <div
                        style={{
                          left: `${settings.date.x * scale}px`,
                          top: `${settings.date.y * scale}px`,
                          fontSize: `${settings.date.fontSize * scale}px`,
                          color: settings.date.color,
                        }}
                        className={`absolute whitespace-nowrap origin-top-left ${getCssFontFamily(settings.date.font)} ${getCssFontWeight(settings.date.font)}`}
                      >
                        {event.date
                          ? new Date(event.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })
                          : ""}
                      </div>
                    )}

                    {/* Certificate Code */}
                    {settings.certificateId?.show !== false && (
                      <div
                        style={{
                          left: `${settings.certificateId.x * scale}px`,
                          top: `${settings.certificateId.y * scale}px`,
                          fontSize: `${settings.certificateId.fontSize * scale}px`,
                          color: settings.certificateId.color,
                        }}
                        className={`absolute whitespace-nowrap origin-top-left ${getCssFontFamily(settings.certificateId.font)} ${getCssFontWeight(settings.certificateId.font)}`}
                      >
                        {result.certificateCode}
                      </div>
                    )}

                    {/* QR Code */}
                    {settings.qrCode?.show !== false && (
                      <div
                        style={{
                          left: `${settings.qrCode.x * scale}px`,
                          top: `${settings.qrCode.y * scale}px`,
                          width: `${settings.qrCode.size * scale}px`,
                          height: `${settings.qrCode.size * scale}px`,
                        }}
                        className="absolute border border-slate-300 bg-white p-0.5 flex items-center justify-center"
                      >
                        <div className="relative w-full h-full border border-slate-200">
                          <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 border border-slate-800 bg-white" />
                          <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 border border-slate-800 bg-white" />
                          <div className="absolute bottom-0.5 left-0.5 w-1.5 h-1.5 border border-slate-800 bg-white" />
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
