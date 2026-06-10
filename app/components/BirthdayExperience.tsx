"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { Confetti } from "./Confetti";
import { FloatingBubbles } from "./FloatingBubbles";
import { OpenEnvelope } from "./OpenEnvelope";
import { WishCards } from "./WishCards";

function AgeBadge() {
  return (
    <div className="relative inline-flex items-center justify-center">
      <div
        className="absolute inset-0 rounded-full blur-md opacity-60"
        style={{ background: "var(--pink)" }}
      />
      <div
        className="relative w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-white font-bold text-3xl md:text-4xl shadow-lg"
        style={{
          background: "linear-gradient(135deg, #ff8fab, #e84393)",
          fontFamily: "var(--font-caveat), cursive",
        }}
      >
        22
      </div>
    </div>
  );
}

function HeartRain({ hearts }: { hearts: { id: number; x: number; y: number }[] }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-40" aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute text-2xl"
          style={{
            left: h.x,
            top: h.y,
            animation: "heart-rise 1.2s ease-out forwards",
          }}
        >
          💗
        </span>
      ))}
    </div>
  );
}

export function BirthdayExperience() {
  const [confetti, setConfetti] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [meetupHover, setMeetupHover] = useState(false);
  const [entered, setEntered] = useState(false);

  const celebrate = () => setConfetti(true);

  const spawnHeart = useCallback((e: React.MouseEvent) => {
    const id = Date.now() + Math.random();
    setHearts((prev) => [
      ...prev.slice(-8),
      { id, x: e.clientX - 12, y: e.clientY - 24 },
    ]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 1200);
  }, []);

  if (!entered) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-6"
        style={{
          background:
            "linear-gradient(160deg, #fff8f5 0%, #ffe0ef 40%, #f0e6ff 100%)",
        }}
      >
        <FloatingBubbles />
        <div className="relative z-10 text-center max-w-md animate-float-up">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--pink)] mb-4 font-medium">
            something for you
          </p>
          <h1
            className="text-5xl md:text-6xl mb-6"
            style={{
              fontFamily: "var(--font-caveat), cursive",
              color: "var(--ink)",
            }}
          >
            Ready, Durba?
          </h1>
          <p className="text-[var(--ink)]/60 mb-8 leading-relaxed">
            I made you a little birthday surprise. No rush — open it whenever
            you feel like it.
          </p>
          <button
            onClick={() => setEntered(true)}
            className="celebrate-btn text-white font-semibold px-10 py-4 rounded-full text-lg shadow-lg"
          >
            Open it ✨
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative min-h-screen"
      style={{
        background:
          "linear-gradient(160deg, #fff8f5 0%, #ffe0ef 35%, #f0e6ff 70%, #e8f8f2 100%)",
      }}
      onClick={spawnHeart}
    >
      <FloatingBubbles />
      <Confetti active={confetti} onDone={() => setConfetti(false)} />
      <HeartRain hearts={hearts} />

      {/* Hero */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 pt-16 pb-20">
        <p
          className="text-sm uppercase tracking-[0.25em] text-[var(--pink)] mb-3 font-medium animate-float-up"
          style={{ animationDelay: "0.1s" }}
        >
          June 11 · turning 22
        </p>

        <h1
          className="text-center shimmer-text text-5xl sm:text-6xl md:text-7xl font-bold mb-4 animate-float-up"
          style={{
            fontFamily: "var(--font-caveat), cursive",
            animationDelay: "0.2s",
          }}
        >
          Happy Birthday, Durba!
        </h1>

        <div className="mb-8 animate-float-up" style={{ animationDelay: "0.3s" }}>
          <AgeBadge />
        </div>

        <div
          className="polaroid glass-card p-3 pb-10 rounded-sm shadow-xl max-w-[280px] md:max-w-xs animate-float-up"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="relative aspect-square overflow-hidden rounded-sm">
            <Image
              src="/durba.jpg"
              alt="Durba"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 280px, 320px"
            />
          </div>
          <p
            className="text-center mt-4 text-[var(--ink)]/70 text-xl"
            style={{ fontFamily: "var(--font-caveat), cursive" }}
          >
            the birthday girl 🎂
          </p>
        </div>

        <p
          className="mt-8 text-center text-[var(--ink)]/55 text-sm max-w-sm animate-float-up"
          style={{ animationDelay: "0.5s" }}
        >
          click anywhere for little hearts · scroll down for more
        </p>

        <div
          className="mt-6 animate-drift text-2xl opacity-40"
          aria-hidden="true"
        >
          ↓
        </div>
      </section>

      {/* Safe space message */}
      <section className="relative z-10 px-6 py-20 max-w-2xl mx-auto">
        <div className="glass-card rounded-3xl p-8 md:p-10 shadow-lg">
          <span className="text-3xl mb-4 block">🫶</span>
          <h2
            className="text-3xl md:text-4xl mb-5 text-[var(--ink)]"
            style={{ fontFamily: "var(--font-caveat), cursive" }}
          >
            A safe space, always
          </h2>
          <p className="text-[var(--ink)]/80 leading-relaxed text-base md:text-lg">
            You never have to perform around me. If something&apos;s been sitting
            heavy on your chest — the kind of thing you&apos;d normally keep to
            yourself because you&apos;re worried about how it&apos;ll land — you
            can bring it here. I&apos;ll listen. I won&apos;t judge. I won&apos;t
            make it about me. Some things are hard to say out loud, and
            that&apos;s okay. Whenever you&apos;re ready, I&apos;m here.
          </p>
        </div>
      </section>

      {/* Wish cards */}
      <section className="relative z-10 px-6 py-16 max-w-3xl mx-auto">
        <h2
          className="text-center text-3xl md:text-4xl mb-3 text-[var(--ink)]"
          style={{ fontFamily: "var(--font-caveat), cursive" }}
        >
          Wishes for your year
        </h2>
        <p className="text-center text-[var(--ink)]/50 text-sm mb-8">
          flip the cards — there&apos;s one for you behind each
        </p>
        <WishCards />
      </section>

      {/* Letter */}
      <section className="relative z-10 px-6 py-16 max-w-2xl mx-auto">
        <h2
          className="text-center text-3xl md:text-4xl mb-8 text-[var(--ink)]"
          style={{ fontFamily: "var(--font-caveat), cursive" }}
        >
          A note for you
        </h2>
        <OpenEnvelope />
      </section>

      {/* Meetup */}
      <section className="relative z-10 px-6 py-16 max-w-lg mx-auto">
        <button
          className="w-full text-left glass-card rounded-3xl p-8 shadow-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
          style={{
            transform: meetupHover ? "scale(1.02)" : "scale(1)",
            boxShadow: meetupHover
              ? "0 20px 50px rgba(255, 95, 168, 0.2)"
              : undefined,
          }}
          onMouseEnter={() => setMeetupHover(true)}
          onMouseLeave={() => setMeetupHover(false)}
          onClick={(e) => {
            e.stopPropagation();
            setMeetupHover((v) => !v);
          }}
        >
          <div className="flex items-start gap-4">
            <span
              className={`text-4xl transition-transform duration-300 ${
                meetupHover ? "scale-125 rotate-12" : ""
              }`}
            >
              ☕
            </span>
            <div>
              <h3
                className="text-2xl md:text-3xl text-[var(--ink)] mb-2"
                style={{ fontFamily: "var(--font-caveat), cursive" }}
              >
                Let&apos;s meet up soon
              </h3>
              <p className="text-[var(--ink)]/75 leading-relaxed text-sm md:text-base">
                {meetupHover
                  ? "I genuinely want to meet you — our first time, in person. No pressure, just us having a really good time. We'll laugh, talk, and I'll make sure to get you things too. That's a promise. Just say when you're ready."
                  : "Tap here — I'm really looking forward to meeting you for the first time."}
              </p>
            </div>
          </div>
        </button>
      </section>

      {/* Celebrate */}
      <section className="relative z-10 px-6 py-24 flex flex-col items-center gap-6">
        <p
          className="text-center text-2xl md:text-3xl text-[var(--ink)] max-w-md leading-relaxed"
          style={{ fontFamily: "var(--font-playfair), serif", fontStyle: "italic" }}
        >
          Here&apos;s to 22 — and to every beautiful thing still ahead of you.
        </p>

        <button
          onClick={(e) => {
            e.stopPropagation();
            celebrate();
          }}
          className="celebrate-btn text-white font-bold px-12 py-5 rounded-full text-lg md:text-xl shadow-xl flex items-center gap-3"
        >
          <span className="animate-heart inline-block">🎉</span>
          Celebrate!
        </button>

        <p
          className="text-[var(--ink)]/40 text-sm mt-4"
          style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.1rem" }}
        >
          made with love, just for you
        </p>
      </section>
    </div>
  );
}
