import { useEffect, useState } from "react";
import dragonImg from "@/assets/kali-cursor.png";

const DragonCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, [visible]);

  return (
    <div
      className="pointer-events-none fixed z-[9999]"
      style={{
        left: pos.x - 18,
        top: pos.y - 4,
        opacity: visible ? 1 : 0,
        transition: "opacity 0.15s",
      }}
    >
      {/* Red neon glow layers */}
      <div
        className="absolute rounded-full"
        style={{
          width: 60,
          height: 60,
          top: -12,
          left: -12,
          background: "radial-gradient(circle, rgba(255,0,0,0.35) 0%, rgba(255,30,30,0.15) 40%, transparent 70%)",
          filter: "blur(8px)",
          animation: "cursor-glow-pulse 1.5s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 80,
          height: 80,
          top: -22,
          left: -22,
          background: "radial-gradient(circle, rgba(255,0,50,0.2) 0%, transparent 60%)",
          filter: "blur(14px)",
          animation: "cursor-glow-pulse 1.5s ease-in-out infinite 0.3s",
        }}
      />
      <img
        src={dragonImg}
        alt=""
        style={{
          width: 36,
          height: 36,
          filter: "drop-shadow(0 0 6px rgba(255,0,0,0.7)) drop-shadow(0 0 14px rgba(255,30,30,0.5)) drop-shadow(0 0 24px rgba(255,0,50,0.3))",
        }}
      />
    </div>
  );
};

export default DragonCursor;
