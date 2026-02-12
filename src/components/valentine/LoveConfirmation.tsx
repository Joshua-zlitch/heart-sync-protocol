import { useState, useEffect } from "react";
import FloatingHearts from "./FloatingHearts";
import Countdown from "./Countdown";
import MemoryGallery from "./MemoryGallery";
import SecretHeart from "./SecretHeart";
import FloatingTexts from "./FloatingTexts";

const LoveConfirmation = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div
      className="min-h-screen relative"
      style={{ background: "linear-gradient(180deg, hsl(217 60% 22%), hsl(210 65% 30%), hsl(210 60% 25%))" }}
    >
      <FloatingHearts count={25} />
      <FloatingTexts />
      <SecretHeart />

      {/* Sparkle particles */}
      <SparkleField />

      <div
        className={`relative z-10 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Hero section */}
        <section className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-2xl">
            <div className="inline-block animate-pulse-glow rounded-full px-6 py-3 mb-6">
              <h1
                className="font-display text-3xl md:text-5xl font-bold leading-tight"
                style={{ color: "hsl(210 100% 85%)" }}
              >
                Jessy Martina, you just made my 4-year wait worth it 💙
              </h1>
            </div>
            <p className="text-base md:text-xl leading-relaxed text-muted-foreground max-w-lg mx-auto">
              No matter the miles, buffering calls, or time zones… it's always you.
            </p>
          </div>
        </section>

        {/* Countdown */}
        <Countdown />

        {/* Memory Gallery */}
        <MemoryGallery />

        {/* Footer */}
        <footer className="py-12 text-center">
          <p className="text-sm text-muted-foreground">
            Made with 💙 and way too much coding energy
          </p>
        </footer>
      </div>
    </div>
  );
};

const SparkleField = () => {
  const sparkles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 300,
    delay: Math.random() * 6,
    duration: Math.random() * 2 + 2,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${s.left}%`,
            top: `${s.top}px`,
            background: "hsl(210 100% 85%)",
            animation: `sparkle ${s.duration}s ${s.delay}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
};

export default LoveConfirmation;
