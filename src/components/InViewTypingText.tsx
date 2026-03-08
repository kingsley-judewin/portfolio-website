import { useState, useEffect, useRef, forwardRef } from "react";

interface InViewTypingTextProps {
  text: string;
  speed?: number;
  className?: string;
  as?: "p" | "span" | "div";
}

const InViewTypingText = forwardRef<HTMLDivElement, InViewTypingTextProps>(
  ({ text, speed = 15, className = "", as: Tag = "p" }, _ref) => {
    const [displayed, setDisplayed] = useState("");
    const [started, setStarted] = useState(false);
    const [done, setDone] = useState(false);
    const innerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const el = innerRef.current;
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !started) {
            setStarted(true);
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [started]);

    useEffect(() => {
      if (!started) return;
      let i = 0;
      const interval = setInterval(() => {
        if (i < text.length) {
          setDisplayed(text.slice(0, i + 1));
          i++;
        } else {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(interval);
    }, [started, text, speed]);

    return (
      <div ref={innerRef}>
        <Tag className={className}>
          {started ? displayed : "\u00A0"}
          {started && !done && (
            <span className="inline-block w-[2px] h-[1em] bg-foreground/50 ml-0.5 align-middle animate-pulse" />
          )}
        </Tag>
      </div>
    );
  }
);

InViewTypingText.displayName = "InViewTypingText";

export default InViewTypingText;
