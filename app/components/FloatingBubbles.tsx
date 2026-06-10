"use client";

const BUBBLES = [
  { size: 80, top: "8%", left: "6%", color: "#ff8fab", delay: "0s" },
  { size: 50, top: "20%", right: "8%", color: "#c9b1ff", delay: "1.2s" },
  { size: 35, top: "55%", left: "4%", color: "#a8e6cf", delay: "0.6s" },
  { size: 65, top: "70%", right: "5%", color: "#8ecae8", delay: "2s" },
  { size: 28, top: "40%", right: "15%", color: "#ffd93d", delay: "0.3s" },
  { size: 42, top: "85%", left: "20%", color: "#ff5fa8", delay: "1.5s" },
];

export function FloatingBubbles() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {BUBBLES.map((b, i) => (
        <div
          key={i}
          className={`bubble ${i % 2 === 0 ? "animate-drift" : "animate-drift-delayed"}`}
          style={{
            width: b.size,
            height: b.size,
            top: b.top,
            left: b.left,
            right: b.right,
            background: `radial-gradient(circle at 30% 30%, ${b.color}88, ${b.color}33)`,
            animationDelay: b.delay,
          }}
        />
      ))}
    </div>
  );
}
