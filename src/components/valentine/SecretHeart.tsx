import { useState } from "react";

const SecretHeart = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating heart trigger */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 text-2xl animate-bounce cursor-pointer hover:scale-125 transition-transform"
        aria-label="Secret message"
      >
        💙
      </button>

      {/* Secret popup */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="mx-4 max-w-sm w-full rounded-2xl p-8 text-center animate-pulse-glow"
            style={{
              background: "hsl(220 50% 12%)",
              border: "1px solid hsl(210 100% 60% / 0.3)",
              animation: "scale-in 0.4s ease-out, pulse-glow 2s ease-in-out infinite",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-4xl mb-4">💙</p>
            <p
              className="font-display text-lg md:text-xl font-medium leading-relaxed"
              style={{ color: "hsl(210 100% 80%)" }}
            >
              Jessy Martina, even if it takes 4 years, I'd still choose you in every universe.
            </p>
            <button
              onClick={() => setOpen(false)}
              className="mt-6 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              close ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default SecretHeart;
