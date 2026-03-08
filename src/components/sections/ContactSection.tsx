import { motion } from "framer-motion";
import { SocialIcons } from "@/components/ui/social-icons";
import { useEffect, useRef } from "react";

const CHARS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF{}[]<>/\\|@#$%^&*";

function MatrixRain({ width, height }: { width: number; height: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = width;
    canvas.height = height;

    const fontSize = 16;
    const columns = Math.floor(width / fontSize);
    const drops: number[] = Array.from({ length: columns }, () => Math.random() * -50);
    const speeds: number[] = Array.from({ length: columns }, () => 0.4 + Math.random() * 0.6);
    const brightColumns = new Set(
      Array.from({ length: Math.floor(columns * 0.15) }, () => Math.floor(Math.random() * columns))
    );

    let rafId: number;
    let lastTime = 0;

    const draw = (time: number) => {
      rafId = requestAnimationFrame(draw);
      if (!isVisibleRef.current) return;
      if (time - lastTime < 45) return;
      lastTime = time;

      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = CHARS[(Math.random() * CHARS.length) | 0];
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        const isBright = brightColumns.has(i);

        ctx.shadowColor = "rgba(0, 255, 100, 0.8)";
        ctx.shadowBlur = isBright ? 12 : 4;
        ctx.fillStyle = isBright
          ? `rgba(180, 255, 180, ${0.9 + Math.random() * 0.1})`
          : `rgba(0, 255, 70, ${0.7 + Math.random() * 0.3})`;
        ctx.fillText(char, x, y);

        ctx.shadowBlur = 0;
        for (let t = 1; t < 20; t++) {
          const trailY = y - t * fontSize;
          if (trailY < 0) break;
          if (Math.random() > 0.7) {
            const trailChar = CHARS[(Math.random() * CHARS.length) | 0];
            const fade = Math.max(0, 1 - t / 20);
            ctx.fillStyle = `rgba(0, 255, 70, ${fade * (isBright ? 0.5 : 0.3)})`;
            ctx.fillText(trailChar, x, trailY);
          }
        }

        if (y > height && Math.random() > 0.95) drops[i] = 0;
        drops[i] += speeds[i];
      }
    };

    // Only animate when section is in view
    const observer = new IntersectionObserver(
      ([entry]) => { isVisibleRef.current = entry.isIntersecting; },
      { threshold: 0 }
    );
    if (canvas.parentElement?.parentElement) {
      observer.observe(canvas.parentElement.parentElement);
    }

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [width, height]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.85 }}
    />
  );
}

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="relative py-32 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <MatrixRain width={1920} height={800} />
      </div>

      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(0,255,120,0.08) 0%, transparent 60%), " +
            "radial-gradient(ellipse at 50% 100%, rgba(0,255,120,0.06) 0%, transparent 50%), " +
            "linear-gradient(180deg, hsl(0 0% 0% / 0.5) 0%, hsl(0 0% 0% / 0.2) 50%, hsl(0 0% 0% / 0.6) 100%)",
        }}
      />

      <div className="absolute inset-x-0 top-0 h-24 z-[2] bg-gradient-to-b from-background to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 z-[2] bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="font-display text-4xl md:text-5xl font-semibold text-foreground text-glow-soft mb-4"
        >
          Let's Connect
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-muted-foreground text-base md:text-lg leading-relaxed mb-12 max-w-md mx-auto"
        >
          Interested in collaborating on secure systems, AI, or something new? Reach out.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center"
        >
          <SocialIcons />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 font-mono text-xs text-muted-foreground tracking-widest uppercase"
        >
          kingsley.judewin@btech.christuniversity.in
        </motion.p>
      </div>
    </section>
  );
};

export default ContactSection;
