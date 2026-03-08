import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { cn } from "@/lib/utils";

/**
 * TYPES & INTERFACES
 */
export interface SectionCardProps {
  title: string;
  description: string;
  className?: string;
  onBreak?: () => void;
  onClick?: () => void;
}

interface FallState {
  active: boolean;
  velocityX: number;
  velocityY: number;
  rotation: number;
}

interface DebrisData {
  id: number;
  x: number;
  y: number;
  rot: number;
  delay: number;
  path: string;
}

/**
 * CONSTANTS
 */
const PHYSICS = {
  MAX_RANGE: 45,
  DAMAGE_THRESHOLD: 2.5,
  DAMAGE_INCREMENT: 0.08,
  RECOVERY_RATE: 0.05,
  RESPAWN_TIME_MS: 7000,
  DEBRIS_DISAPPEAR_MS: 3000,
  HEALING_DURATION_MS: 10000,
} as const;

const CHUNK_PATHS = [
  "M 0 0 L 20 5 L 15 25 L 5 20 Z",
  "M 5 0 L 25 10 L 15 30 L 0 25 Z",
  "M 10 5 L 30 0 L 25 25 L 5 30 Z",
  "M 0 10 L 20 0 L 30 20 L 10 30 Z",
];

const DEBRIS_THRESHOLDS = [0.3, 0.5, 0.7, 0.9];

/**
 * useBreakableCard Hook
 */
const useBreakableCard = (onBreak?: () => void) => {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [crackLevel, setCrackLevel] = useState(0);
  const [isBroken, setIsBroken] = useState(false);
  const [fallState, setFallState] = useState<FallState>({
    active: false,
    velocityX: 0,
    velocityY: 0,
    rotation: 0,
  });
  const [debrisChunks, setDebrisChunks] = useState<DebrisData[]>([]);
  const [respawnProgress, setRespawnProgress] = useState(0);
  const [isFlashing, setIsFlashing] = useState(false);

  const lastPos = useRef({ x: 0, y: 0 });
  const startPos = useRef({ x: 0, y: 0 });
  const lastTime = useRef(Date.now());
  const shakeIntensity = useRef(0);
  const velocityRef = useRef({ x: 0, y: 0 });
  const crackLevelRef = useRef(0);
  const isBrokenRef = useRef(false);

  const triggerBreak = useCallback(() => {
    if (isBrokenRef.current) return;
    isBrokenRef.current = true;
    setIsBroken(true);
    setIsDragging(false);
    const vx = velocityRef.current.x;
    const baseRotation = Math.max(-60, Math.min(60, vx));
    setFallState({
      active: true,
      velocityX: vx * 0.3,
      velocityY: 5,
      rotation: baseRotation,
    });
    onBreak?.();
  }, [onBreak]);

  const spawnDebris = useCallback(
    (level: number) => {
      const newChunks: DebrisData[] = [];
      DEBRIS_THRESHOLDS.forEach((threshold, i) => {
        if (level >= threshold && debrisChunks.length <= i) {
          newChunks.push({
            id: Date.now() + i,
            x: Math.random() * 80 + 10,
            y: Math.random() * 80 + 10,
            rot: Math.random() * 360,
            delay: 0,
            path: CHUNK_PATHS[Math.floor(Math.random() * CHUNK_PATHS.length)],
          });
        }
      });
      if (newChunks.length > 0) {
        setDebrisChunks((prev) => [...prev, ...newChunks]);
      }
    },
    [debrisChunks.length]
  );

  const handleDragStart = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (isBrokenRef.current) return;
      setIsDragging(true);
      const clientX =
        "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
      const clientY =
        "touches" in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
      startPos.current = { x: clientX - position.x, y: clientY - position.y };
      lastPos.current = { x: clientX, y: clientY };
      lastTime.current = Date.now();
      shakeIntensity.current = 0;
    },
    [position.x, position.y]
  );

  const handleDragMove = useCallback(
    (clientX: number, clientY: number) => {
      if (!isDragging || isBrokenRef.current) return;
      const now = Date.now();
      const dt = Math.max(1, now - lastTime.current);
      const dx = clientX - lastPos.current.x;
      const dy = clientY - lastPos.current.y;
      const vx = dx / dt;
      const vy = dy / dt;
      velocityRef.current = { x: vx * 100, y: vy * 100 };

      const newX = clientX - startPos.current.x;
      const newY = clientY - startPos.current.y;
      const clampedX = Math.max(-PHYSICS.MAX_RANGE, Math.min(PHYSICS.MAX_RANGE, newX));
      const clampedY = Math.max(-PHYSICS.MAX_RANGE, Math.min(PHYSICS.MAX_RANGE, newY));
      setPosition({ x: clampedX, y: clampedY });

      const pushedRight = clampedX >= PHYSICS.MAX_RANGE && vx > 0;
      const pushedLeft = clampedX <= -PHYSICS.MAX_RANGE && vx < 0;
      const pushedDown = clampedY >= PHYSICS.MAX_RANGE && vy > 0;
      const pushedUp = clampedY <= -PHYSICS.MAX_RANGE && vy < 0;
      const isHorizontalImpact = (pushedRight || pushedLeft) && Math.abs(vx) > 0.5;
      const isVerticalImpact = (pushedDown || pushedUp) && Math.abs(vy) > 0.5;

      if (isHorizontalImpact) {
        shakeIntensity.current += PHYSICS.DAMAGE_INCREMENT * 1.5;
        setIsFlashing(true);
        setTimeout(() => setIsFlashing(false), 150);
      } else if (isVerticalImpact) {
        shakeIntensity.current += PHYSICS.DAMAGE_INCREMENT * 0.5;
      } else {
        shakeIntensity.current = Math.max(0, shakeIntensity.current - PHYSICS.RECOVERY_RATE);
      }

      setCrackLevel((prev) => {
        const newLevel = Math.min(1, prev + shakeIntensity.current * 0.025);
        crackLevelRef.current = newLevel;
        spawnDebris(newLevel);
        if (newLevel >= 1) {
          setTimeout(() => triggerBreak(), 0);
        }
        return newLevel;
      });

      lastPos.current = { x: clientX, y: clientY };
      lastTime.current = now;
    },
    [isDragging, spawnDebris, triggerBreak]
  );

  const handleDragEnd = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);
    setPosition({ x: 0, y: 0 });
    shakeIntensity.current = 0;
  }, [isDragging]);

  // Healing
  useEffect(() => {
    if (!isDragging && !isBroken && crackLevel > 0) {
      const interval = setInterval(() => {
        setCrackLevel((prev) => {
          const healAmount = 50 / PHYSICS.HEALING_DURATION_MS;
          const newLevel = Math.max(0, prev - healAmount);
          crackLevelRef.current = newLevel;
          if (newLevel <= 0) setDebrisChunks([]);
          return newLevel;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isDragging, isBroken, crackLevel]);

  // Respawn
  useEffect(() => {
    if (isBroken) {
      setRespawnProgress(0);
      const startTime = Date.now();
      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(100, (elapsed / PHYSICS.RESPAWN_TIME_MS) * 100);
        setRespawnProgress(progress);
        if (elapsed >= PHYSICS.RESPAWN_TIME_MS) {
          clearInterval(interval);
          setIsBroken(false);
          isBrokenRef.current = false;
          setCrackLevel(0);
          crackLevelRef.current = 0;
          setPosition({ x: 0, y: 0 });
          setDebrisChunks([]);
          setFallState({ active: false, velocityX: 0, velocityY: 0, rotation: 0 });
          shakeIntensity.current = 0;
          velocityRef.current = { x: 0, y: 0 };
          setRespawnProgress(0);
        }
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isBroken]);

  // Global listeners
  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: MouseEvent | TouchEvent) => {
      const clientX = "touches" in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
      handleDragMove(clientX, clientY);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", handleDragEnd);
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", handleDragEnd);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", handleDragEnd);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", handleDragEnd);
    };
  }, [isDragging, handleDragMove, handleDragEnd]);

  return {
    isDragging,
    position,
    crackLevel,
    isBroken,
    fallState,
    debrisChunks,
    handleDragStart,
    respawnProgress,
    isFlashing,
  };
};

/**
 * SUB-COMPONENTS
 */
interface DebrisChunkProps {
  x: number;
  y: number;
  rot: number;
  path: string;
}

const DebrisChunk = ({ x, y, rot, path }: DebrisChunkProps) => {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), PHYSICS.DEBRIS_DISAPPEAR_MS);
    return () => clearTimeout(timer);
  }, []);
  if (!visible) return null;
  return (
    <div
      className="absolute w-8 h-8 pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        animation: "debris-fall 2s ease-in forwards",
        transform: `rotate(${rot}deg)`,
      }}
    >
      <svg viewBox="0 0 30 30" className="w-full h-full">
        <path d={path} fill="currentColor" className="text-border" />
      </svg>
    </div>
  );
};

const CrackLines = ({ level }: { level: number }) => {
  if (level < 0.1) return null;
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-20"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      {level >= 0.1 && (
        <path
          d="M 30 0 L 35 25 L 25 50 L 40 75 L 30 100"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
          className="text-foreground/20"
        />
      )}
      {level >= 0.5 && (
        <path
          d="M 70 0 L 60 30 L 75 60 L 65 100"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
          className="text-foreground/30"
        />
      )}
      {level >= 0.9 && (
        <path
          d="M 0 50 L 30 45 L 60 55 L 100 50"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
          className="text-foreground/40"
        />
      )}
    </svg>
  );
};

/**
 * MAIN COMPONENT
 */
export const BreakableCard = ({
  title,
  description,
  className,
  onBreak,
  onClick,
}: SectionCardProps) => {
  const {
    isDragging,
    position,
    crackLevel,
    isBroken,
    fallState,
    debrisChunks,
    handleDragStart,
    respawnProgress,
    isFlashing,
  } = useBreakableCard(onBreak);

  const cardId = useMemo(() => `card-${Math.random().toString(36).substr(2, 9)}`, []);
  const figNum = useMemo(() => Math.floor(Math.random() * 99) + 1, []);

  const fallTransform = useMemo(() => {
    if (!fallState.active) return "";
    const horizontalDrift = fallState.velocityX * 5;
    const rotation = fallState.rotation + (fallState.velocityX > 0 ? 45 : -45);
    return `translate(${horizontalDrift}px, 120vh) rotate(${rotation}deg)`;
  }, [fallState]);

  // Track if it was a click (no significant drag)
  const dragDistance = useRef(0);
  const handleStart = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      dragDistance.current = 0;
      handleDragStart(e);
    },
    [handleDragStart]
  );

  // Detect click vs drag on pointer up
  const handleClick = useCallback(() => {
    if (Math.abs(position.x) < 5 && Math.abs(position.y) < 5 && !isBroken) {
      onClick?.();
    }
  }, [position, isBroken, onClick]);

  return (
    <div className="relative w-72 h-96 select-none">
      {/* LAYER 1: Shadow Remnant */}
      <div
        className={cn(
          "absolute inset-0 rounded-2xl border border-dashed border-border/30 bg-muted/5 flex items-center justify-center text-muted-foreground/30 text-sm font-mono transition-opacity duration-500",
          isBroken ? "opacity-100" : "opacity-0"
        )}
      >
        <span>Gone</span>
        {isBroken && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="h-1 bg-muted/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-foreground/40 rounded-full transition-all duration-100"
                style={{ width: `${respawnProgress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* LAYER 2: Debris */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      >
        {debrisChunks.map((chunk) => (
          <DebrisChunk key={chunk.id} x={chunk.x} y={chunk.y} rot={chunk.rot} path={chunk.path} />
        ))}
      </div>

      {/* LAYER 3: Interactive Card */}
      <div
        className={cn(
          "absolute inset-0 rounded-2xl border border-border bg-card cursor-grab active:cursor-grabbing transition-shadow duration-300 overflow-hidden",
          isDragging && "shadow-2xl",
          isBroken && "pointer-events-none",
          isFlashing && "border-destructive",
          className
        )}
        onMouseDown={handleStart}
        onTouchStart={handleStart}
        onMouseUp={handleClick}
        onTouchEnd={handleClick}
        style={{
          transform:
            isBroken && fallState.active
              ? fallTransform
              : `translate(${position.x}px, ${position.y}px)`,
          transition: isBroken
            ? "transform 2s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 2s ease-out"
            : isDragging
            ? "none"
            : "transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
          opacity: isBroken ? 0 : 1,
          mask: debrisChunks.length > 0 ? `url(#mask-${cardId})` : "none",
          WebkitMaskImage: debrisChunks.length > 0 ? `url(#mask-${cardId})` : "none",
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
        } as React.CSSProperties}
      >
        <div className="relative z-10 p-6 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground font-display">{title}</h3>
            <div className="w-2 h-2 rounded-full bg-foreground/20" />
          </div>
          {/* Body */}
          <p className="text-sm text-muted-foreground flex-1">{description}</p>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 px-6 py-4 flex justify-between items-center text-xs text-muted-foreground font-mono border-t border-border/50">
          <span>Fig. {figNum.toString().padStart(2, "0")}</span>
          <span className={cn(crackLevel > 0.7 && "text-destructive font-bold")}>
            {crackLevel > 0 ? `${Math.round(crackLevel * 100)}% DMG` : "INTACT"}
          </span>
        </div>

        {/* Overlays */}
        <CrackLines level={crackLevel} />
        {crackLevel > 0.2 && (
          <div
            className="absolute inset-0 bg-destructive/5 pointer-events-none"
            style={{ opacity: crackLevel * 0.3 }}
          />
        )}
      </div>

      {/* LAYER 4: SVG Mask Definitions */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <mask
            id={`mask-${cardId}`}
            maskUnits="objectBoundingBox"
            maskContentUnits="objectBoundingBox"
          >
            <rect width="1" height="1" fill="white" />
            {debrisChunks.map((chunk) => (
              <g
                key={chunk.id}
                transform={`translate(${chunk.x / 100}, ${chunk.y / 100}) scale(0.15)`}
              >
                <path d={chunk.path} fill="black" />
              </g>
            ))}
          </mask>
        </defs>
      </svg>
    </div>
  );
};

export const Component = BreakableCard;
