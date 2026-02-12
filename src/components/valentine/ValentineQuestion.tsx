import { useState, useCallback } from "react";
import FloatingHearts from "./FloatingHearts";

interface ValentineQuestionProps {
  onYes: () => void;
}

const ValentineQuestion = ({ onYes }: ValentineQuestionProps) => {
  const [crashing, setCrashing] = useState(false);
  const [rebooting, setRebooting] = useState(false);
  const [rebootProgress, setRebootProgress] = useState(0);
  const [niceTry, setNiceTry] = useState(false);
  const [heartBurst, setHeartBurst] = useState(false);

  const handleNo = useCallback(() => {
    setCrashing(true);

    setTimeout(() => {
      setRebooting(true);
      const interval = setInterval(() => {
        setRebootProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 5;
        });
      }, 40);
    }, 2000);

    setTimeout(() => {
      setCrashing(false);
      setRebooting(false);
      setRebootProgress(0);
      setNiceTry(true);
      setTimeout(() => setNiceTry(false), 3000);
    }, 4500);
  }, []);

  const handleYes = useCallback(() => {
    setHeartBurst(true);
    setTimeout(() => onYes(), 1500);
  }, [onYes]);

  if (crashing) {
    return (
      <div
        className={`fixed inset-0 z-40 flex items-center justify-center ${!rebooting ? "animate-shake" : ""}`}
        style={{ background: "hsl(0 0% 3%)" }}
      >
        <div className="text-center px-6 max-w-md">
          {!rebooting ? (
            <>
              <p className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "hsl(0 80% 55%)" }}>
                ⚠ SYSTEM ERROR ⚠
              </p>
              <p className="font-mono-terminal text-sm md:text-base mb-2 text-foreground">
                Jessy Martina attempted to select the wrong answer.
              </p>
              <p className="font-mono-terminal text-sm md:text-base text-muted-foreground">
                Rebooting romance.exe…
              </p>
            </>
          ) : (
            <>
              <p className="font-mono-terminal text-sm mb-4 text-muted-foreground">Rebooting romance.exe…</p>
              <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "hsl(0 0% 15%)" }}>
                <div
                  className="h-full rounded-full transition-all duration-75"
                  style={{
                    width: `${rebootProgress}%`,
                    background: "linear-gradient(90deg, hsl(210 100% 50%), hsl(210 100% 70%))",
                  }}
                />
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, hsl(217 50% 18%), hsl(210 50% 28%), hsl(217 45% 22%))" }}
    >
      <FloatingHearts count={20} />

      {/* Heart burst */}
      {heartBurst && <HeartBurst />}

      {/* Nice try floating text */}
      {niceTry && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-float-text">
          <p className="font-mono-terminal text-lg" style={{ color: "hsl(210 100% 70%)" }}>Nice try. 😏</p>
        </div>
      )}

      <div
        className="relative z-10 mx-4 max-w-md w-full rounded-2xl p-8 md:p-10 text-center animate-pulse-glow"
        style={{
          background: "hsl(220 50% 12% / 0.9)",
          backdropFilter: "blur(20px)",
          border: "1px solid hsl(210 100% 60% / 0.2)",
        }}
      >
        <h1 className="font-display text-3xl md:text-4xl font-bold mb-3" style={{ color: "hsl(210 100% 80%)" }}>
          Jessy Martina…
        </h1>
        <p className="text-sm md:text-base mb-6 text-muted-foreground">
          Yes, this entire website is about you.
        </p>
        <p className="text-base md:text-lg mb-8 font-medium text-foreground leading-relaxed">
          Will you be my Valentine even if we have to survive 4 more years of long distance?
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={handleYes}
            className="px-8 py-3 rounded-xl text-base font-bold transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, hsl(340 80% 55%), hsl(330 80% 65%))",
              color: "white",
              boxShadow: "0 0 25px hsl(340 80% 55% / 0.4)",
            }}
          >
            YES OBVIOUSLY 💖
          </button>
          <button
            onClick={handleNo}
            className="px-8 py-3 rounded-xl text-base font-medium transition-all duration-300 hover:scale-105"
            style={{
              background: "hsl(220 30% 18%)",
              color: "hsl(215 20% 65%)",
              border: "1px solid hsl(220 30% 25%)",
            }}
          >
            No 😒
          </button>
        </div>
      </div>
    </div>
  );
};

const HeartBurst = () => {
  const hearts = Array.from({ length: 30 }, (_, i) => {
    const angle = (i / 30) * 360;
    const distance = Math.random() * 400 + 200;
    return {
      id: i,
      tx: Math.cos((angle * Math.PI) / 180) * distance,
      ty: Math.sin((angle * Math.PI) / 180) * distance,
      rotation: Math.random() * 720 - 360,
      size: Math.random() * 24 + 12,
      delay: Math.random() * 0.3,
    };
  });

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute"
          style={{
            fontSize: h.size,
            ["--tx" as string]: `${h.tx}px`,
            ["--ty" as string]: `${h.ty}px`,
            ["--rotation" as string]: `${h.rotation}deg`,
            animation: `heart-burst 1.2s ${h.delay}s ease-out forwards`,
          }}
        >
          💙
        </span>
      ))}
    </div>
  );
};

export default ValentineQuestion;
