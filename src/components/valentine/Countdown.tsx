import { useState, useEffect } from "react";

const TARGET_DATE = new Date();
TARGET_DATE.setFullYear(TARGET_DATE.getFullYear() + 4);

interface TimeLeft {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const calculateTimeLeft = (): TimeLeft => {
  const now = new Date();
  const diff = TARGET_DATE.getTime() - now.getTime();

  const totalSeconds = Math.max(0, Math.floor(diff / 1000));
  const years = Math.floor(totalSeconds / (365.25 * 24 * 3600));
  const remaining1 = totalSeconds - years * Math.floor(365.25 * 24 * 3600);
  const months = Math.floor(remaining1 / (30.44 * 24 * 3600));
  const remaining2 = remaining1 - months * Math.floor(30.44 * 24 * 3600);
  const days = Math.floor(remaining2 / (24 * 3600));
  const remaining3 = remaining2 - days * 24 * 3600;
  const hours = Math.floor(remaining3 / 3600);
  const remaining4 = remaining3 - hours * 3600;
  const minutes = Math.floor(remaining4 / 60);
  const seconds = remaining4 - minutes * 60;

  return { years, months, days, hours, minutes, seconds };
};

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Years", value: timeLeft.years },
    { label: "Months", value: timeLeft.months },
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="py-20 px-4">
      <h2
        className="font-display text-2xl md:text-3xl font-bold text-center mb-12"
        style={{ color: "hsl(210 100% 80%)" }}
      >
        Countdown until we can finally hug:
      </h2>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4 max-w-3xl mx-auto">
        {units.map((u) => (
          <div
            key={u.label}
            className="rounded-xl p-4 text-center animate-pulse-glow"
            style={{
              background: "hsl(220 50% 12% / 0.7)",
              border: "1px solid hsl(210 100% 60% / 0.2)",
            }}
          >
            <span
              className="block text-3xl md:text-4xl font-bold font-mono-terminal"
              style={{ color: "hsl(210 100% 75%)" }}
            >
              {String(u.value).padStart(2, "0")}
            </span>
            <span className="text-xs md:text-sm text-muted-foreground mt-1 block">{u.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Countdown;
