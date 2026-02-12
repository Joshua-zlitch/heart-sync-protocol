import { useState, useCallback } from "react";
import HackingIntro from "@/components/valentine/HackingIntro";
import ValentineQuestion from "@/components/valentine/ValentineQuestion";
import LoveConfirmation from "@/components/valentine/LoveConfirmation";

type Stage = "hacking" | "question" | "confirmed";

const Index = () => {
  const [stage, setStage] = useState<Stage>("hacking");

  const handleIntroComplete = useCallback(() => setStage("question"), []);
  const handleYes = useCallback(() => setStage("confirmed"), []);

  return (
    <div className="min-h-screen overflow-x-hidden">
      {stage === "hacking" && <HackingIntro onComplete={handleIntroComplete} />}
      {stage === "question" && <ValentineQuestion onYes={handleYes} />}
      {stage === "confirmed" && <LoveConfirmation />}
    </div>
  );
};

export default Index;
