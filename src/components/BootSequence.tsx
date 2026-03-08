import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LINES = [
  "SYSTEM BOOT",
  "IDENTITY VERIFIED",
  "KINGBOT ONLINE",
];

interface BootSequenceProps {
  onComplete: () => void;
}

const BootSequence = ({ onComplete }: BootSequenceProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [complete, setComplete] = useState(false);

  const stableOnComplete = useCallback(onComplete, []);

  useEffect(() => {
    if (currentIndex < BOOT_LINES.length) {
      const timer = setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setComplete(true);
        setTimeout(stableOnComplete, 800);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, stableOnComplete]);

  const visibleLines = BOOT_LINES.slice(0, currentIndex);

  return (
    <AnimatePresence>
      {!complete && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center">
            {visibleLines.map((line, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`font-mono text-xs tracking-[0.3em] mb-4 ${
                  idx === BOOT_LINES.length - 1
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {line}
              </motion.div>
            ))}
            <motion.div
              className="mt-8 mx-auto h-px bg-border overflow-hidden"
              style={{ width: 120 }}
            >
              <motion.div
                className="h-full bg-foreground/30"
                initial={{ width: "0%" }}
                animate={{ width: `${(currentIndex / BOOT_LINES.length) * 100}%` }}
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BootSequence;
