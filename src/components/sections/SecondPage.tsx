import { motion } from "framer-motion";
import { Spotlight } from "@/components/ui/spotlight";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { SplineScene } from "@/components/ui/splite";
import { Shield, FolderKanban, Mail, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useRef, useEffect } from "react";

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const gridItems = [
  {
    area: "md:[grid-area:1/1/2/7]",
    icon: <Shield className="size-4 text-foreground" />,
    title: "About Me",
    description: "AI Security Engineer obsessed with building systems that can't break.",
    onClick: () => scrollTo("about"),
  },
  {
    area: "md:[grid-area:1/7/2/13]",
    icon: <FolderKanban className="size-4 text-foreground" />,
    title: "Projects & Experience",
    description: "Award-winning security tools and unbreakable architectures.",
    onClick: () => scrollTo("experience"),
  },
  {
    area: "md:[grid-area:2/1/3/7]",
    icon: <Cpu className="size-4 text-foreground" />,
    title: "Tech Stack & Tools",
    description: "Python, React, PyTorch, AWS, Solidity, and the full security toolkit.",
    onClick: () => scrollTo("techstack"),
  },
  {
    area: "md:[grid-area:2/7/3/13]",
    icon: <Mail className="size-4 text-foreground" />,
    title: "Contact",
    description: "Let's connect and build the next generation of secure systems together.",
    onClick: () => scrollTo("contact"),
  },
];

interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}

const GridItem = ({ area, icon, title, description, onClick }: GridItemProps) => {
  return (
    <li className={cn("min-h-[8rem] list-none", area)}>
      <div className="relative h-full rounded-2xl border border-border p-px">
        <GlowingEffect
          spread={40}
          glow
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={3}
        />
        <div
          onClick={onClick}
          className="relative flex h-full cursor-pointer flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-border bg-background p-6 transition-colors hover:bg-muted/50"
        >
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg border border-border bg-muted">
                {icon}
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {title}
              </h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>
        </div>
      </div>
    </li>
  );
};

/** Only render Spline when section scrolls into view */
function LazySpline() {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { rootMargin: "200px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full h-full">
      {inView && (
        <SplineScene
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="w-full h-full"
        />
      )}
    </div>
  );
}

const SecondPage = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-20 py-16 relative"
    >
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" />

      <div className="w-full max-w-7xl flex flex-col lg:flex-row items-stretch gap-0">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex flex-col justify-center"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground text-glow-soft mb-3">
            Explore My Work
          </h2>
          <p className="text-muted-foreground text-base mb-8 max-w-md">
            Navigate through my projects, experience, and ways to connect.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {gridItems.map((item) => (
              <GridItem key={item.title} {...item} />
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex-1 relative min-h-[400px] lg:min-h-[600px]"
        >
          <LazySpline />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default SecondPage;
