"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, ExternalLink, QrCode, X } from "lucide-react";
import QRCode from "qrcode";

interface EventQrModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventTitle: string;
  url: string;
}

export default function EventQrModal({
  isOpen,
  onClose,
  eventTitle,
  url,
}: EventQrModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);
  const [qrGenerated, setQrGenerated] = useState(false);

  useEffect(() => {
    if (isOpen && url && canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        url,
        {
          width: 260,
          margin: 2,
          color: {
            dark: "#0f172a",
            light: "#ffffff",
          },
          errorCorrectionLevel: "H",
        },
        (error) => {
          if (error) {
            console.error("Failed to render QR Code on canvas:", error);
          } else {
            setQrGenerated(true);
          }
        }
      );
    }
  }, [isOpen, url]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQr = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = `${eventTitle.trim().replace(/\s+/g, "_")}_QRCode.png`;
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div
        className="relative w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 transition-colors"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1 mb-4">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400 mb-2">
            <QrCode className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-50 line-clamp-1">
            {eventTitle}
          </h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Scan to open the participant certificate portal
          </p>
        </div>

        {/* QR Code Canvas */}
        <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 border border-slate-100 dark:bg-zinc-950 dark:border-zinc-800/80 mb-4">
          <canvas
            ref={canvasRef}
            className="rounded-xl shadow-xs bg-white p-2"
          />
          <span className="mt-2 text-[11px] font-mono text-slate-400 truncate max-w-xs">
            High-Resolution (Level H ECC)
          </span>
        </div>

        {/* URL Box */}
        <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-100 dark:bg-zinc-800/60 text-xs font-mono text-slate-700 dark:text-zinc-300 mb-4">
          <span className="truncate flex-1 select-all">{url}</span>
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg bg-white dark:bg-zinc-900 shadow-2xs hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-300 transition-colors shrink-0"
            title="Copy URL"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handleDownloadQr}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white px-3 py-2.5 text-xs font-semibold shadow-xs transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            Download PNG
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 px-3 py-2.5 text-xs font-semibold transition-colors"
          >
            Open Portal
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
