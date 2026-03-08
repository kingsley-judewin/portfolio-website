import { useState, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SplineScene } from "@/components/ui/splite";
import BootSequence from "@/components/BootSequence";
import KingBotDialogue from "@/components/KingBotDialogue";
import SecondPage from "@/components/sections/SecondPage";
import AboutSection from "@/components/sections/AboutSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import TechStackSection from "@/components/sections/TechStackSection";
import ContactSection from "@/components/sections/ContactSection";
import MatrixRainBackground from "@/components/ui/matrix-rain-background";

const Index = () => {
  const [booted, setBooted] = useState(false);
  const onBootComplete = useCallback(() => setBooted(true), []);

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0.3]);
  const heroY = useTransform(scrollY, [0, 400], [0, -80]);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <MatrixRainBackground />
      {!booted && <BootSequence onComplete={onBootComplete} />}
      <div className="scan-line" />

      {booted && (
        <>
          {/* Hero Section */}
          <motion.div
            style={{ opacity: heroOpacity, y: heroY }}
            className="relative z-10 min-h-screen flex flex-col lg:flex-row items-center justify-center px-6 md:px-12 lg:px-20 py-12 gap-8 lg:gap-0"
          >
            {/* Left: Hero content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="flex-1 flex flex-col justify-center max-w-xl"
            >
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-foreground text-glow-soft mb-3">
                Kingsley
                <br />
                Judewin
              </h1>

              <p className="text-sm md:text-base tracking-[0.2em] uppercase text-muted-foreground mb-8">
                AI Security Engineer
              </p>

              <KingBotDialogue />

              <motion.button
                onClick={scrollToAbout}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.8 }}
                className="mt-8 self-start font-mono text-xs tracking-[0.25em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 border border-border hover:border-foreground/30 rounded-lg px-6 py-3"
              >
                About Me
              </motion.button>
            </motion.div>

            {/* Right: 3D Robot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, delay: 0.5, ease: "easeOut" }}
              className="flex-1 relative min-h-[500px] lg:min-h-screen w-full self-stretch"
            >
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full kingbot-scene"
              />
            </motion.div>
          </motion.div>

          {/* Second Page with Display Cards */}
          <div className="relative z-20">
            <SecondPage />
          </div>

          {/* About Me Section */}
          <AboutSection />

          {/* Tech Stack & Tools (scroll morph) */}

          {/* Tech Stack & Tools */}
          <TechStackSection />

          {/* Experience & Projects Section */}
          <ExperienceSection />

          {/* Contact Section */}
          <ContactSection />
        </>
      )}
    </div>
  );
};

export default Index;
