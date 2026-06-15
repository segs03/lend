import { motion, useInView } from "motion/react";
import { useRef, useEffect, useState } from "react";
import { Shield, Star, Users, TrendingUp } from "lucide-react";

function useCountUp(target: number, duration = 2000, inView = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress === 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, inView]);
  return value;
}

const stats = [
  { icon: Users, value: 248000, suffix: "+", label: "Happy borrowers", color: "var(--teal)" },
  { icon: TrendingUp, value: 4.2, suffix: "B", label: "Total disbursed", prefix: "$", color: "var(--gold)", isFloat: true },
  { icon: Star, value: 4.9, suffix: "/5", label: "Average rating", color: "#4f8ef7", isFloat: true },
  { icon: Shield, value: 99.4, suffix: "%", label: "Approval rate", color: "#7c5cbf", isFloat: true },
];

function StatCard({ icon: Icon, value, suffix, label, prefix = "", color, isFloat = false, index }: any) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const intTarget = isFloat ? Math.round(value * 10) : value;
  const counted = useCountUp(intTarget, 2000, inView);
  const display = isFloat ? (counted / 10).toFixed(1) : counted.toLocaleString();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.04 }}
      className="rounded-2xl p-6 text-center"
      style={{ background: "var(--navy-2)", border: "1px solid var(--border)" }}
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: `${color}18` }}>
        <Icon size={22} style={{ color }} />
      </div>
      <div style={{ fontFamily: "var(--font-mono)", fontSize: "2rem", fontWeight: 700, color }}>
        {prefix}{display}{suffix}
      </div>
      <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>{label}</p>
    </motion.div>
  );
}

export function TrustStats() {
  return (
    <section className="py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} index={i} />
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center items-center gap-6 mt-10"
        >
          {["FDIC Insured", "256-bit SSL", "SOC 2 Certified", "CFPB Compliant", "BBB Accredited"].map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-xs"
              style={{ background: "var(--navy-3)", border: "1px solid var(--border)", color: "var(--muted-foreground)", fontFamily: "var(--font-mono)" }}
            >
              <Shield size={12} style={{ color: "var(--teal)" }} />
              {badge}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
