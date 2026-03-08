import { motion } from "framer-motion";
import MatrixRainBackground from "@/components/ui/matrix-rain-background";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import novaresImg from "@/assets/novares-pipeline.png";
import ieeeImg from "@/assets/ieee-launch.jpeg";
import icetechImg from "@/assets/icetech-award.jpg";
import securePlatformImg from "@/assets/secure-platform.png";
import guardianboxImg from "@/assets/guardianbox.png";
import sentimentImg from "@/assets/sentiment-oracle.png";
import cinemindImg from "@/assets/cinemind.png";
import ragChatbotImg from "@/assets/rag-chatbot.png";
const experienceData = [
  {
    name: "Security Engineer @ Novares",
    designation: "Incubation Startup | CHRIST University",
    quote:
      "Zero-Trust Document Pipeline — YARA-based malware detection at entry point, encryption-to-S3 pipeline ensuring documents are verified, sanitized, and encrypted before storage. DDoS protection via load balancing and API rate limiting with IP-based access control. JWT authentication with salted hashing, zero plaintext passwords, and role-based access control. The result: a compliance platform where security failures are architecturally impossible.",
    src: novaresImg,
  },
  {
    name: "Backend Engineer @ IEEE Manager",
    designation: "Official Launch at AGM | Mentored by Dr. Shashi Kumar D, Ph.D",
    quote:
      "Built and launched IEEE Manager — a centralized operations platform for IEEE society activities. Designed complete MongoDB schema and document models. Built authentication with role-based access control, approval workflows, and validation logic. Document-oriented architecture optimized for flexibility and university-scale reliability. Launched at AGM. Now operational. Solving real problems with engineered systems.",
    src: ieeeImg,
  },
  {
    name: "DATA GUARDIAN — Endpoint Behavioral Security",
    designation: "2nd Prize, ICETech 2025 | ₹10,000 Award",
    quote:
      "An endpoint security system that detects threats other tools miss — before damage occurs. Real-time USB event detection, bidirectional file transfer surveillance, custom directory protection, browser activity tracking, and instant mobile alerts. Project Lead & System Architect — conceived the original idea, designed complete system architecture and event pipeline. Security that anticipates threats, not reacts to breaches.",
    src: icetechImg,
  },
  {
    name: "Secure Project Management Platform",
    designation: "Prevention-first document management with malware detection",
    quote:
      "RBAC with strict privilege separation. JWT authentication with password hashing. YARA-based malware detection engine scanning every PDF upload. Files validated and scanned before storage — security at the entry point. SQL database for users, roles, permissions, and file metadata. Isolated security layer separate from business logic. The architecture makes compromise structurally impossible.",
    src: securePlatformImg,
  },
  {
    name: "GuardianBox — Zero-Knowledge Encrypted File Sharing",
    designation: "Internship Project @ Persevex",
    quote:
      "Built a file sharing system where the server cannot decrypt your files — by design. Client-side AES-256-GCM encryption with PBKDF2 key derivation. Encryption keys never transmitted to backend. Server stores only encrypted bytes — no keys, no plaintext, no assumptions. Full server/S3 compromise equals zero data exposure. The backend is blind — architecturally, not just operationally.",
    src: guardianboxImg,
  },
  {
    name: "Sentiment Oracle — On-Chain Social Intelligence for DeFi",
    designation: "Autonomous DeFi sentiment pipeline on Polygon Amoy",
    quote:
      "A fully autonomous pipeline that brings social sentiment onto the blockchain. Ingests real-time social content (Reddit RSS + 1.6M Twitter dataset). Cleans noise: sarcasm, spam, manipulation, viral spikes. Fine-tuned DistilBERT transformer for sentiment analysis. Computes engagement-weighted Community Vibe Score with EMA smoothing. Pushes sentiment data on-chain to Solidity smart contract. Emits Bullish/Bearish/Neutral events consumable by other contracts. Smart contracts that can listen to the crowd.",
    src: sentimentImg,
  },
  {
    name: "CineMind AI — Hybrid Movie Recommendation Engine",
    designation: "Mood-based recommendations with LLM query expansion",
    quote:
      "A recommendation system that understands what you feel like watching, not just what you've watched before. Natural language mood input with Groq Llama 3.1 query expansion. Semantic search across 14,737 movies using sentence-transformer embeddings. Hybrid scoring: 0.45 semantic + 0.35 rating + 0.20 popularity with diversity re-ranking. Every recommendation includes a why explanation. Tech Stack: FastAPI, sentence-transformers, Groq LLM, Three.js, Framer Motion.",
    src: cinemindImg,
  },
  {
    name: "RAG Security Chatbot — Interactive Security Learning",
    designation: "Retrieval-augmented generation for cybersecurity education",
    quote:
      "A RAG chatbot that teaches cybersecurity concepts through conversational AI. Answers security questions using context-aware retrieval. Explains complex security concepts in simple language with real-world examples and attack scenarios. Interactive learning powered by LLM reasoning. Built for security education, onboarding engineers into secure development practices, and making threat modeling accessible.",
    src: ragChatbotImg,
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="relative z-20 bg-background py-16 overflow-hidden">
      <div className="relative z-10 px-6 md:px-12 pt-16 pb-4 max-w-[900px] mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display text-5xl md:text-6xl lg:text-[64px] font-bold tracking-wide text-foreground text-glow-soft mb-4"
        >
          Experience & Projects
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-muted-foreground text-base md:text-lg max-w-lg mx-auto"
        >
          Navigate through systems I've built and problems I've solved.
        </motion.p>
      </div>

      <div className="relative z-10">
        <AnimatedTestimonials testimonials={experienceData} autoplay />
      </div>
    </section>
  );
};

export default ExperienceSection;
