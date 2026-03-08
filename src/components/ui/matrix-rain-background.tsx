import { useEffect, useRef } from "react";

const COMMANDS = [
  "sudo", "ls", "cd", "rm", "chmod", "grep", "cat", "echo", "mkdir", "pwd",
  "ssh", "scp", "wget", "curl", "apt", "pip", "git", "npm", "node", "python",
  "docker", "kill", "ps", "top", "df", "du", "tar", "zip", "nano", "vim",
  "bash", "zsh", "exit", "man", "ifconfig", "ping", "nmap", "iptables",
  "./run", ">>", "&&", "||", "|", ">/dev/null", "$HOME", "$PATH", "0x4F",
  "root@kali:~#", "usr/bin", "/etc/passwd", "id_rsa", "authorized_keys",
];

const MatrixRainBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const fontSize = 14;
    const colWidth = fontSize * 4;
    let columns = Math.floor(width / colWidth);
    let drops = Array.from({ length: columns }, () => Math.random() * -30);
    let speeds = Array.from({ length: columns }, () => 0.2 + Math.random() * 0.4);

    let rafId: number;
    let lastTime = 0;
    const interval = 50; // ms between frames
    let isVisible = true;

    const draw = (time: number) => {
      rafId = requestAnimationFrame(draw);
      if (!isVisible) return;
      if (time - lastTime < interval) return;
      lastTime = time;

      ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const cmd = COMMANDS[(Math.random() * COMMANDS.length) | 0];
        const x = i * colWidth;
        const y = drops[i] * fontSize;

        ctx.shadowColor = "rgba(0, 255, 100, 0.6)";
        ctx.shadowBlur = 8;
        ctx.fillStyle = `rgba(0, 255, 80, ${0.6 + Math.random() * 0.3})`;
        ctx.fillText(cmd, x, y);

        // Faint trail
        ctx.shadowBlur = 0;
        for (let t = 1; t < 8; t++) {
          const ty = y - t * fontSize * 1.2;
          if (ty < 0) break;
          if (Math.random() > 0.6) {
            const tc = COMMANDS[(Math.random() * COMMANDS.length) | 0];
            const fade = Math.max(0, 1 - t / 8);
            ctx.fillStyle = `rgba(0, 255, 70, ${fade * 0.15})`;
            ctx.fillText(tc, x, ty);
          }
        }

        if (y > height && Math.random() > 0.97) drops[i] = 0;
        drops[i] += speeds[i];
      }
    };

    rafId = requestAnimationFrame(draw);

    const onVisChange = () => { isVisible = !document.hidden; };
    document.addEventListener("visibilitychange", onVisChange);

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      columns = Math.floor(width / colWidth);
      drops = Array.from({ length: columns }, () => Math.random() * -30);
      speeds = Array.from({ length: columns }, () => 0.2 + Math.random() * 0.4);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisChange);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 0,
          background:
            "radial-gradient(ellipse at 50% 20%, rgba(0,255,100,0.03) 0%, transparent 60%), " +
            "radial-gradient(ellipse at 80% 80%, rgba(0,255,120,0.02) 0%, transparent 50%), " +
            "radial-gradient(ellipse at 20% 70%, rgba(0,200,100,0.015) 0%, transparent 50%)",
        }}
      />
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0, opacity: 0.25 }}
      />
    </>
  );
};

export default MatrixRainBackground;
