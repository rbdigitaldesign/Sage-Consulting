"use client";
import React from "react";

export default function LegalNotice({ className = "" }: { className?: string }) {
  const show =
    process.env.NEXT_PUBLIC_SHOW_LEGAL_WARNING !== "false"; // visible by default

  if (!show) return null;

  return (
    <aside
      role="note"
      aria-label="legal review required"
      className={`mb-8 rounded-lg border-2 border-red-700 bg-red-50 p-4 text-red-900 shadow-sm ${className}`}
    >
      <p className="font-semibold">
        ⚠️ IMPORTANT: This is template legal content. Have a qualified lawyer
        review and adapt it for your jurisdiction before publishing.
      </p>
    </aside>
  );
}
