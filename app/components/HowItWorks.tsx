import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { FileText, Search, CheckCircle2, Banknote } from "lucide-react";

const steps = [
  {
    icon: FileText,
    number: "01",
    title: "Complete your application",
    desc: "Fill out our secure online form in under 5 minutes. We only ask for what we absolutely need.",
    color: "var(--teal)",
  },
  {
    icon: Search,
    number: "02",
    title: "Instant credit review",
    desc: "Our AI-powered system analyzes your profile and matches you with the best available rates.",
    color: "var(--gold)",
  },
  {
    icon: CheckCircle2,
    number: "03",
    title: "Review your offer",
    desc: "Receive a personalized loan offer with transparent terms. No hidden fees, ever.",
    color: "#4f8ef7",
  },
  {
    icon: Banknote,
    number: "04",
    title: "Funds in your account",
    desc: "Accept your offer and receive funds directly into your bank account within 24 hours.",
    color: "#7c5cbf",
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section ref={ref} className="py-24 px-4 md:px-8 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-widest mb-4 block" style={{ color: "var(--teal)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
            Process
          </span>
          <h2 style={{ fontFamily: "var(--font-display)", color: "var(--foreground)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.2 }}>
            Simple as
            <span style={{ color: "var(--gold)", fontStyle: "italic" }}> 1, 2, 3, 4</span>
          </h2>
          <p className="mt-4 text-base max-w-xl mx-auto" style={{ color: "var(--muted-foreground)" }}>
            From application to funds — our streamlined process gets money in your hands faster than any traditional bank.
          </p>
        </motion.div>

        <div className="relative">
          {/* Progress line */}
          <div className="absolute left-6 top-0 bottom-0 w-px hidden md:block" style={{ background: "var(--navy-4)" }}>
            <motion.div
              className="absolute top-0 left-0 w-full"
              style={{ height: lineHeight, background: "linear-gradient(to bottom, var(--teal), var(--gold), #4f8ef7, #7c5cbf)" }}
            />
          </div>

          <div className="space-y-6 md:space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="flex gap-6 md:gap-8 items-start group"
                style={{ paddingBottom: i < steps.length - 1 ? "3rem" : 0 }}
              >
                {/* Step dot */}
                <div className="relative flex-shrink-0 z-10">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ background: `${step.color}18`, border: `2px solid ${step.color}`, boxShadow: `0 0 20px ${step.color}30` }}
                  >
                    <step.icon size={20} style={{ color: step.color }} />
                  </motion.div>
                </div>

                {/* Content */}
                <div
                  className="flex-1 rounded-2xl p-6 group-hover:border-opacity-40 transition-all"
                  style={{
                    background: "var(--navy-2)",
                    border: "1px solid var(--border)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = `${step.color}44`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs mb-1 block" style={{ color: step.color, fontFamily: "var(--font-mono)" }}>{step.number}</span>
                      <h3 style={{ color: "var(--foreground)", fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: "1.1rem" }}>{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>{step.desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
