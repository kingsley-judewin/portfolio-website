import SphereImageGrid, { ImageData } from "@/components/ui/img-sphere";
import MatrixRainBackground from "@/components/ui/matrix-rain-background";

import pythonLogo from "@/assets/tech/python.png";
import jsLogo from "@/assets/tech/javascript.webp";
import htmlcssLogo from "@/assets/tech/htmlcss.png";
import mongoLogo from "@/assets/tech/mongodb.png";
import reactLogo from "@/assets/tech/react.png";
import nodeLogo from "@/assets/tech/nodejs.png";
import dockerLogo from "@/assets/tech/docker.png";
import fastapiLogo from "@/assets/tech/fastapi.jpeg";
import burpsuiteLogo from "@/assets/tech/burpsuite.png";
import wiresharkLogo from "@/assets/tech/wireshark.jpg";
import metasploitLogo from "@/assets/tech/metasploit.jpg";
import githubLogo from "@/assets/tech/github.png";
import grafanaLogo from "@/assets/tech/grafana.png";
import cursorLogo from "@/assets/tech/cursor.png";
import claudeLogo from "@/assets/tech/claude.svg";
import kaliLogo from "@/assets/tech/kali.webp";

const IMAGES: ImageData[] = [
  { id: "python", src: pythonLogo, alt: "Python", title: "Python" },
  { id: "js", src: jsLogo, alt: "JavaScript", title: "JavaScript" },
  { id: "htmlcss", src: htmlcssLogo, alt: "HTML/CSS", title: "HTML/CSS" },
  { id: "mongo", src: mongoLogo, alt: "MongoDB", title: "MongoDB" },
  { id: "react", src: reactLogo, alt: "React", title: "React" },
  { id: "node", src: nodeLogo, alt: "Node.js", title: "Node.js" },
  { id: "docker", src: dockerLogo, alt: "Docker", title: "Docker" },
  { id: "fastapi", src: fastapiLogo, alt: "FastAPI", title: "FastAPI" },
  { id: "burpsuite", src: burpsuiteLogo, alt: "Burp Suite", title: "Burp Suite" },
  { id: "wireshark", src: wiresharkLogo, alt: "Wireshark", title: "Wireshark" },
  { id: "metasploit", src: metasploitLogo, alt: "Metasploit", title: "Metasploit" },
  { id: "github", src: githubLogo, alt: "GitHub", title: "GitHub" },
  { id: "grafana", src: grafanaLogo, alt: "Grafana", title: "Grafana" },
  { id: "cursor", src: cursorLogo, alt: "Cursor AI", title: "Cursor AI" },
  { id: "claude", src: claudeLogo, alt: "Claude AI", title: "Claude AI" },
  { id: "kali", src: kaliLogo, alt: "Kali Linux", title: "Kali Linux" },
];

export default function TechStackSection() {
  return (
    <section
      id="techstack"
      className="relative w-full min-h-screen flex flex-col items-center justify-center gap-10 py-20 bg-background overflow-hidden"
    >
      <div className="relative z-10 text-center space-y-3">
        <h2 className="font-display text-3xl md:text-5xl font-semibold text-foreground text-glow-soft">
          Tech Stack & Tools
        </h2>
        <p className="text-muted-foreground text-sm font-mono tracking-[0.2em] uppercase">
          Drag to explore my arsenal
        </p>
      </div>
      <div className="relative z-10">
      <SphereImageGrid
        images={IMAGES}
        containerSize={500}
        sphereRadius={180}
        dragSensitivity={0.8}
        momentumDecay={0.96}
        maxRotationSpeed={6}
        baseImageScale={0.18}
        hoverScale={1.3}
        perspective={1000}
        autoRotate
        autoRotateSpeed={0.2}
      />
      </div>
    </section>
  );
}
