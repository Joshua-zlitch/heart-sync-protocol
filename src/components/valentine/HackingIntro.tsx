import { useState, useEffect, useCallback } from "react";

const TERMINAL_LINES = [
  "> Establishing connection...",
  "> Bypassing distance (4 years remaining)...",
  "> Syncing time zones...",
  "> Uploading feelings...",
  "> Almost there...",
];

interface HackingIntroProps {
  onComplete: () => void;
}

const HackingIntro = ({ onComplete }: HackingIntroProps) => {
  const [visibleLines, setVisibleLines] = useState(0);
  const [progress, setProgress] = useState(0);
  const [accessGranted, setAccessGranted] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Show terminal lines one by one
    const lineInterval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= TERMINAL_LINES.length) {
          clearInterval(lineInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 600);

    return () => clearInterval(lineInterval);
  }, []);

  useEffect(() => {
    // Start progress bar after lines are shown
    if (visibleLines < TERMINAL_LINES.length) return;

    const startDelay = setTimeout(() => {
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            return 100;
          }
          return prev + 2;
        });
      }, 60);

      return () => clearInterval(progressInterval);
    }, 400);

    return () => clearTimeout(startDelay);
  }, [visibleLines]);

  useEffect(() => {
    if (progress === 100 && !accessGranted) {
      setTimeout(() => setAccessGranted(true), 300);
    }
  }, [progress, accessGranted]);

  useEffect(() => {
    if (accessGranted) {
      setTimeout(() => setFadeOut(true), 1200);
      setTimeout(() => onComplete(), 2000);
    }
  }, [accessGranted, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-700 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
      style={{ background: "linear-gradient(135deg, hsl(220 60% 6%), hsl(220 60% 12%), hsl(217 60% 8%))" }}
    >
      {/* Particle dots */}
      <ParticleField />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-lg px-6 text-center">
        <h1 className="font-mono-terminal text-2xl md:text-3xl font-bold text-primary mb-8 animate-pulse-glow inline-block px-4 py-2 rounded">
          Hacking Jessy Martina's Heart…
        </h1>

        <div className="text-left space-y-2 mb-8">
          {TERMINAL_LINES.map((line, i) => (
            <p
              key={i}
              className={`font-mono-terminal text-sm md:text-base transition-all duration-500 ${
                i < visibleLines ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
              }`}
              style={{ color: "hsl(210 100% 75%)" }}
            >
              {line}
            </p>
          ))}
        </div>

        {/* Progress bar */}
        {visibleLines >= TERMINAL_LINES.length && (
          <div className="w-full h-3 rounded-full overflow-hidden mb-6" style={{ background: "hsl(220 40% 15%)" }}>
            <div
              className="h-full rounded-full transition-all duration-100"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, hsl(210 100% 50%), hsl(210 100% 70%))",
                boxShadow: "0 0 15px hsl(210 100% 60% / 0.6)",
              }}
            />
          </div>
        )}

        {/* Access Granted */}
        {accessGranted && (
          <p
            className="font-mono-terminal text-2xl md:text-3xl font-bold animate-pulse-glow inline-block px-4 py-2"
            style={{ color: "hsl(210 100% 70%)" }}
          >
            Access Granted 💙
          </p>
        )}
      </div>
    </div>
  );
};

const ParticleField = () => {
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 3 + 1,
    delay: Math.random() * 5,
    duration: Math.random() * 3 + 2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: "hsl(210 100% 70%)",
            opacity: 0.3,
            animation: `sparkle ${p.duration}s ${p.delay}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
};

export default HackingIntro;
