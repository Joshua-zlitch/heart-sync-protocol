import { useState, useEffect } from "react";

const TEXTS = [
  "WiFi can't break this.",
  "Long distance but emotionally close.",
  "Loading… forever.",
  "Heart status: Permanently yours.",
  "Buffering love…",
  "Connection: Unbreakable.",
];

const FloatingTexts = () => {
  const [activeText, setActiveText] = useState<{ text: string; id: number; left: number } | null>(null);

  useEffect(() => {
    let counter = 0;
    const show = () => {
      const text = TEXTS[counter % TEXTS.length];
      const left = Math.random() * 70 + 15;
      setActiveText({ text, id: counter, left });
      counter++;
      setTimeout(() => setActiveText(null), 4000);
    };

    const interval = setInterval(show, 6000);
    // Show first one after 3s
    const initialTimeout = setTimeout(show, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimeout);
    };
  }, []);

  if (!activeText) return null;

  return (
    <div
      key={activeText.id}
      className="fixed z-40 pointer-events-none animate-float-text font-mono-terminal text-xs md:text-sm"
      style={{
        left: `${activeText.left}%`,
        top: "70%",
        color: "hsl(210 100% 70% / 0.6)",
      }}
    >
      {activeText.text}
    </div>
  );
};

export default FloatingTexts;
