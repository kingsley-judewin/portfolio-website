import { motion, type Variants } from "framer-motion";
import InViewTypingText from "@/components/InViewTypingText";
import kingsleyPortrait from "@/assets/kingsley-portrait.jpeg";
import kingsleyPhoto from "@/assets/kingsley-photo.jpeg";
const fade: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative z-20 min-h-screen bg-background py-32 px-6 md:px-12 overflow-hidden"
    >
      {/* Portrait background — light & glowing */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${kingsleyPortrait})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          opacity: 0.12,
          filter: "brightness(1.8) contrast(0.9) saturate(0)",
        }}
      />
      {/* Soft radial glow overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.08) 0%, transparent 60%), " +
            "radial-gradient(ellipse at 50% 80%, hsl(0 0% 0% / 0.9) 0%, hsl(0 0% 0% / 0.7) 100%)",
        }}
      />
      {/* Top/bottom fade */}
      <div className="absolute inset-x-0 top-0 h-32 z-[2] bg-gradient-to-b from-background to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 z-[2] bg-gradient-to-t from-background to-transparent" />

      <div className="mx-auto max-w-[900px] relative z-10">
        {/* Title */}
        <div className="flex items-center justify-between gap-8 mb-16">
          <motion.h2
            variants={fade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={0}
            className="font-display text-5xl md:text-6xl lg:text-[64px] font-bold tracking-wide text-foreground text-glow-soft"
          >
            About Me
          </motion.h2>

          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            custom={1}
            className="flex-shrink-0"
          >
            <img
              src={kingsleyPhoto}
              alt="Kingsley Judewin"
              className="w-[140px] h-[180px] md:w-[160px] md:h-[200px] object-cover rounded-xl border-2 border-foreground/20 shadow-lg shadow-foreground/5"
            />
          </motion.div>
        </div>

        {/* Intro */}
        <Block i={1}>
          <InViewTypingText
            text="I don't wait for systems to break. I build them so they can't."
            speed={25}
            className="text-lg md:text-xl leading-relaxed text-foreground/90 font-medium"
          />
        </Block>

        <Block i={2}>
          <InViewTypingText
            text="I'm Kingsley Judewin, an AI Security Engineer obsessed with a singular idea: the best security happens before the attack, not after."
            speed={12}
            className="text-muted-foreground leading-[1.85] text-base md:text-lg"
          />
        </Block>

        <Block i={3}>
          <InViewTypingText
            text="While most engineers patch vulnerabilities, I architect systems where vulnerabilities don't exist in the first place. I think like an attacker to build like a defender—analyzing trust boundaries, anticipating exploitation patterns, and engineering controls that stop threats at the point of entry."
            speed={8}
            className="text-muted-foreground leading-[1.85] text-base md:text-lg"
          />
        </Block>

        {/* What I Actually Do */}
        <SubHeading i={4}>What I Actually Do</SubHeading>

        <Block i={5}>
          <InViewTypingText
            text="I build intelligent defense systems that combine backend engineering, application security, and threat modeling. My work doesn't just monitor—it predicts, prevents, and neutralizes."
            speed={10}
            className="text-muted-foreground leading-[1.85] text-base md:text-lg"
          />
        </Block>

        <Block i={6}>
          <InViewTypingText
            text="Every system I design operates on one principle: assume adversarial behavior from the start. No blind trust. No assumptions. Just architectures that remain resilient even when attackers probe every boundary."
            speed={8}
            className="text-muted-foreground leading-[1.85] text-base md:text-lg"
          />
        </Block>

        {/* Systems */}
        <div id="projects" className="scroll-mt-24" />
        <SubHeading i={7}>Systems That Speak Louder Than Words</SubHeading>

        {/* DATA GUARDIAN */}
        <Block i={8}>
          <ProjectCard
            emoji="🏆"
            label="DATA GUARDIAN — 2nd Prize, ICETech 2025"
            body="An endpoint behavioral security system that detects the threats others miss: unauthorized USB activity, suspicious file transfers, abnormal system behavior. Real-time threat intelligence at the device level, stopping compromise before it spreads."
            footnote="The difference? Most tools react to breaches. DATA GUARDIAN prevents them."
          />
        </Block>

        {/* Secure Document Platform */}
        <Block i={9}>
          <ProjectCard
            emoji="🛡️"
            label="Secure Document Platform"
            body="A prevention-first architecture with integrated malware detection. Documents are analyzed, stripped, and sanitized before they touch the system. Zero trust. Zero compromise. Zero exceptions."
          />
        </Block>

        {/* IEEE Manager Backend */}
        <Block i={10}>
          <ProjectCard
            emoji="⚙️"
            label="IEEE Manager Backend"
            body="Engineered the complete backend architecture and database design for centralized IEEE operations management across the university. Structured workflows, role-based access control, and scalable data models that handle complexity without breaking."
          />
        </Block>

        {/* Teaching & Leading */}
        <SubHeading i={11}>Beyond Building — Teaching &amp; Leading</SubHeading>

        <Block i={12}>
          <InViewTypingText
            text="Security isn't just about systems; it's about mindset."
            speed={20}
            className="text-muted-foreground leading-[1.85] text-base md:text-lg"
          />
        </Block>

        <Block i={13}>
          <InViewTypingText
            text="I conducted a Generative AI workshop for 50+ engineers, demonstrating real-world applications of LLMs and agentic AI. The goal wasn't just understanding—it was building. I helped engineers move from theoretical knowledge to creating practical, production-ready AI systems."
            speed={8}
            className="text-muted-foreground leading-[1.85] text-base md:text-lg"
          />
        </Block>

        <Block i={14}>
          <InViewTypingText
            text="Because the future of security isn't just technical—it's educational. The best defense is a community that thinks like defenders."
            speed={12}
            className="text-muted-foreground leading-[1.85] text-base md:text-lg"
          />
        </Block>

        {/* The Bigger Picture */}
        <SubHeading i={15}>The Bigger Picture</SubHeading>

        <Block i={16}>
          <InViewTypingText
            text="Currently pursuing B.Tech in Electronics and Communication Engineering at CHRIST University, I'm at the intersection of security research and practical implementation."
            speed={10}
            className="text-muted-foreground leading-[1.85] text-base md:text-lg"
          />
        </Block>

        <Block i={17}>
          <InViewTypingText
            text="But here's what drives me:"
            speed={25}
            className="text-muted-foreground leading-[1.85] text-base md:text-lg"
          />
        </Block>

        <Block i={18}>
          <InViewTypingText
            text="The next wave of cyber threats won't be stopped by antivirus software or firewalls. They'll be stopped by intelligent architectures that understand context, predict adversarial behavior, and self-heal before damage propagates."
            speed={8}
            className="text-muted-foreground leading-[1.85] text-base md:text-lg"
          />
        </Block>

        <Block i={19}>
          <InViewTypingText
            text="My long-term focus is security engineering at the architectural level—designing systems that remain resilient in an AI-driven threat landscape where attacks evolve faster than traditional defenses can adapt."
            speed={8}
            className="text-muted-foreground leading-[1.85] text-base md:text-lg"
          />
        </Block>

        {/* Philosophy */}
        <SubHeading i={20}>My Philosophy</SubHeading>

        <motion.blockquote
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          custom={21}
          className="my-10 border-l-2 border-foreground/20 pl-6 md:pl-8 py-4"
        >
          <InViewTypingText
            text={`"Security is not a feature you add—it's the architecture you choose. Build systems assuming failure. Design for adversaries. Eliminate trust where verification is possible."`}
            speed={15}
            className="text-foreground/80 text-lg md:text-xl leading-relaxed italic"
          />
        </motion.blockquote>

        {/* Final */}
        <Block i={22}>
          <InViewTypingText
            text="I don't build walls. I build labyrinths where attackers lose themselves before finding anything valuable."
            speed={18}
            className="text-foreground/90 leading-[1.85] text-base md:text-lg font-medium"
          />
        </Block>

        <Block i={23}>
          <InViewTypingText
            text="I don't patch holes. I build foundations where holes can't form."
            speed={20}
            className="text-foreground/90 leading-[1.85] text-base md:text-lg font-medium"
          />
        </Block>

        <Block i={24}>
          <InViewTypingText
            text="I don't respond to threats. I design systems where threats never get the chance to execute."
            speed={18}
            className="text-foreground/90 leading-[1.85] text-base md:text-lg font-medium"
          />
        </Block>

        {/* CTA */}
        <div id="contact" className="scroll-mt-24" />
        <motion.div
          variants={fade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          custom={25}
          className="mt-24 text-center"
        >
          <h3 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-6">
            Let's Build Something Unbreakable
          </h3>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-[600px] mx-auto">
            If you're working on secure architectures, threat modeling, or the next generation of defensive systems—let's connect.
          </p>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-[600px] mx-auto mt-4">
            The future of security is prevention. And I'm building it, one system at a time.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

/* Reusable animated block */
function Block({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <motion.div
      variants={fade}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      custom={i}
      className="mb-6"
    >
      {children}
    </motion.div>
  );
}

/* Sub-heading */
function SubHeading({ i, children }: { i: number; children: React.ReactNode }) {
  return (
    <motion.h3
      variants={fade}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      custom={i}
      className="font-display text-2xl md:text-3xl font-semibold text-foreground mt-16 mb-8 tracking-tight"
    >
      {children}
    </motion.h3>
  );
}

/* Project card */
function ProjectCard({
  emoji,
  label,
  body,
  footnote,
}: {
  emoji: string;
  label: string;
  body: string;
  footnote?: string;
}) {
  return (
    <div className="glass-panel-subtle rounded-xl p-6 md:p-8">
      <p className="text-foreground font-semibold text-base md:text-lg mb-3">
        {emoji} {label}
      </p>
      <p className="text-muted-foreground leading-[1.85] text-base">
        {body}
      </p>
      {footnote && (
        <p className="text-foreground/70 text-sm mt-4 italic">{footnote}</p>
      )}
    </div>
  );
}

export default AboutSection;
