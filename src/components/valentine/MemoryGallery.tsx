import { useEffect, useRef, useState } from "react";

const MEMORIES = [
  { caption: "That time we stayed up too late." },
  { caption: "Our chaotic FaceTime era." },
  { caption: "When you made my day without trying." },
  { caption: "Proof we're cute." },
  { caption: "More memories loading…" },
  { caption: "This spot is reserved for the future." },
];

const MemoryGallery = () => {
  return (
    <section className="py-20 px-4">
      <h2
        className="font-display text-2xl md:text-3xl font-bold text-center mb-12"
        style={{ color: "hsl(210 100% 80%)" }}
      >
        Our Little Universe ✨
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
        {MEMORIES.map((m, i) => (
          <MemoryCard key={i} caption={m.caption} index={i} />
        ))}
      </div>
    </section>
  );
};

const MemoryCard = ({ caption, index }: { caption: string; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div
        className="rounded-2xl overflow-hidden group cursor-pointer"
        style={{
          background: "hsl(220 50% 15%)",
          border: "1px solid hsl(210 100% 60% / 0.15)",
        }}
      >
        <div
          className="aspect-[4/3] flex items-center justify-center transition-transform duration-500 group-hover:scale-105"
          style={{ background: "linear-gradient(135deg, hsl(217 50% 18%), hsl(210 60% 25%))" }}
        >
          <span className="text-4xl">💙</span>
        </div>
        <p className="p-4 text-sm text-center text-muted-foreground">{caption}</p>
      </div>
    </div>
  );
};

export default MemoryGallery;
