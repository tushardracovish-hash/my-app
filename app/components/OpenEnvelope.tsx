"use client";

import { useState } from "react";

export function OpenEnvelope() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-6">
      <button
        onClick={() => setOpen((v) => !v)}
        className="group relative w-full max-w-md focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 rounded-2xl"
        aria-expanded={open}
        aria-label={open ? "Close letter" : "Open letter"}
      >
        <div
          className="relative mx-auto w-64 h-44 md:w-72 md:h-48"
          style={{ perspective: "800px" }}
        >
          {/* Envelope body */}
          <div
            className="absolute inset-0 rounded-lg shadow-lg"
            style={{
              background: "linear-gradient(160deg, #ff8fab 0%, #ff5fa8 100%)",
            }}
          />

          {/* Letter inside */}
          <div
            className={`letter-slide absolute left-3 right-3 bottom-2 rounded-md bg-white shadow-md p-4 md:p-5 z-10 ${
              open ? "revealed" : ""
            }`}
            style={{ height: open ? "auto" : "70%", minHeight: "120px" }}
          >
            <p
              className="text-[var(--ink)]/90 text-sm md:text-base leading-relaxed"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Dear Durba,
            </p>
            <div
              className={`mt-3 space-y-3 text-sm md:text-[0.95rem] leading-relaxed text-[var(--ink)]/80 transition-opacity duration-500 ${
                open ? "opacity-100" : "opacity-0"
              }`}
            >
              <p>
                I want you to know — you can talk to me about anything. The messy
                stuff, the quiet stuff, the things you&apos;re not sure how to
                say out loud. There&apos;s no judgment here, only listening. You
                don&apos;t have to have it all figured out around me.
              </p>
              <p>
                I hope this year brings you every good thing — laughter that
                sneaks up on you, days that feel lighter, people who truly see
                you, and little moments that remind you how deeply you matter.
              </p>
              <p>
                And when you&apos;re ready — let&apos;s finally meet. Our first
                time, in person. I&apos;m genuinely excited for it, for the fun
                we&apos;ll have, and I&apos;ll be getting you things too —
                because you deserve that.
              </p>
              <p
                className="pt-1 text-[var(--pink-deep)]"
                style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.25rem" }}
              >
                Always rooting for you,
              </p>
            </div>
          </div>

          {/* Envelope flap */}
          <div
            className={`envelope-flap absolute top-0 left-0 right-0 h-24 md:h-28 z-20 ${
              open ? "open" : ""
            }`}
            style={{
              background: "linear-gradient(180deg, #ff6b9d 0%, #ff8fab 100%)",
              clipPath: "polygon(0 0, 50% 55%, 100% 0)",
              transformStyle: "preserve-3d",
            }}
          />

          {/* Bottom fold */}
          <div
            className="absolute bottom-0 left-0 right-0 h-20 z-[5]"
            style={{
              background: "linear-gradient(0deg, #e84393 0%, #ff5fa8 100%)",
              clipPath: "polygon(0 100%, 50% 30%, 100% 100%)",
            }}
          />
        </div>

        <p className="mt-4 text-sm text-[var(--ink)]/50 group-hover:text-[var(--pink)] transition-colors">
          {open ? "tap to close ↑" : "tap to open the letter 💌"}
        </p>
      </button>
    </div>
  );
}
