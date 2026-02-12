import { useEffect, useRef, useState } from "react";
import memory1 from "@/assets/memory-1.jpg";
import memory2 from "@/assets/memory-2.jpg";
import memory3 from "@/assets/memory-3.jpg";
import memory4 from "@/assets/memory-4.jpg";
import memory5 from "@/assets/memory-5.jpg";
import memory6 from "@/assets/memory-6.jpg";
import memory7 from "@/assets/memory-7.jpg";

const MEMORIES = [
  { image: memory1, caption: "That time we stayed up too late." },
  { image: memory2, caption: "Our chaotic FaceTime era." },
  { image: memory3, caption: "When you made my day without trying." },
  { image: memory4, caption: "1st year anniversary." },
  { image: memory5, caption: "The best half." },
  { image: memory6, caption: "Proof we're cute." },
  { image: memory7, caption: "More memories to come…" },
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
          <MemoryCard key={i} image={m.image} caption={m.caption} index={i} />
        ))}
      </div>
    </section>
  );
};

const MemoryCard = ({ image, caption, index }: { image: string; caption: string; index: number }) => {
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
        <img
          src={image}
          alt={caption}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <p className="p-4 text-sm text-center text-muted-foreground" style={{ background: "hsl(220 50% 12%)" }}>{caption}</p>
      </div>
    </div>
  );
};

export default MemoryGallery;
