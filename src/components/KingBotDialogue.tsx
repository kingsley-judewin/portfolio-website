import { motion } from "framer-motion";
import TypingText from "./TypingText";

const MESSAGE = `Hello.\n\nI am KingBot — the AI assistant of Kingsley Judewin.\n\nKingsley is a cybersecurity engineer focused on building secure systems and intelligent defense technologies.\n\nHis work explores the intersection of offensive security, AI-driven protection systems, and secure backend architectures designed to detect, prevent, and respond to modern cyber threats.\n\nI will guide you through his work, research, and security systems.`;

const KingBotDialogue = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
      className="glass-panel rounded-xl p-6 max-w-md w-full"
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-border">
        <div className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-pulse" />
        <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
          KingBot Online
        </span>
      </div>

      {/* Message */}
      <div className="min-h-[220px] text-sm leading-relaxed whitespace-pre-line">
        <TypingText
          text={MESSAGE}
          speed={20}
          className="text-muted-foreground"
        />
      </div>
    </motion.div>
  );
};

export default KingBotDialogue;
