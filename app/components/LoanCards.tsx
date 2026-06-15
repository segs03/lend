import { motion } from "motion/react";
import { CheckCircle, Zap, Home, GraduationCap, Car, Briefcase } from "lucide-react";

const loans = [
  {
    icon: Zap,
    name: "Express Personal",
    tagline: "Fast funds when you need them most",
    rate: "6.9%",
    rateLabel: "APR from",
    range: "$1K – $50K",
    term: "12–60 months",
    badge: "Most Popular",
    badgeColor: "var(--teal)",
    features: ["Instant approval decision", "Funds in 24 hours", "No collateral required", "Flexible repayment"],
    accent: "var(--teal)",
  },
  {
    icon: Home,
    name: "Home Equity",
    tagline: "Unlock the value of your home",
    rate: "4.2%",
    rateLabel: "APR from",
    range: "$25K – $500K",
    term: "60–240 months",
    badge: "Best Rate",
    badgeColor: "var(--gold)",
    features: ["Lowest rates guaranteed", "Tax deductible interest", "Large loan amounts", "Competitive terms"],
    accent: "var(--gold)",
  },
  {
    icon: Car,
    name: "Auto Financing",
    tagline: "Drive your dream car today",
    rate: "5.4%",
    rateLabel: "APR from",
    range: "$5K – $80K",
    term: "24–84 months",
    badge: null,
    badgeColor: "#4f8ef7",
    features: ["New & used vehicles", "Pre-approval available", "Dealer partnerships", "No prepayment penalty"],
    accent: "#4f8ef7",
  },
  {
    icon: GraduationCap,
    name: "Student Loan",
    tagline: "Invest in your education",
    rate: "3.8%",
    rateLabel: "APR from",
    range: "$2K – $150K",
    term: "12–120 months",
    badge: null,
    badgeColor: "#7c5cbf",
    features: ["Grace period available", "Income-based options", "No origination fee", "Refinancing available"],
    accent: "#7c5cbf",
  },
  {
    icon: Briefcase,
    name: "Business Loan",
    tagline: "Scale your business faster",
    rate: "7.5%",
    rateLabel: "APR from",
    range: "$10K – $2M",
    term: "12–120 months",
    badge: null,
    badgeColor: "var(--teal)",
    features: ["Revenue-based approval", "Line of credit option", "Equipment financing", "SBA loan programs"],
    accent: "var(--teal)",
  },
];

export function LoanCards() {
  return (
    <section className="py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs tracking-widest mb-4 block" style={{ color: "var(--teal)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
            Our Products
          </span>
          <h2 style={{ fontFamily: "var(--font-display)", color: "var(--foreground)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, lineHeight: 1.2 }}>
            A loan for every
            <span style={{ color: "var(--teal)", fontStyle: "italic" }}> milestone</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {loans.map((loan, i) => (
            <motion.div
              key={loan.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="relative group rounded-2xl p-6 flex flex-col cursor-pointer"
              style={{
                background: "var(--navy-2)",
                border: "1px solid var(--border)",
                transition: "box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 32px ${loan.accent}22`;
                (e.currentTarget as HTMLElement).style.borderColor = `${loan.accent}44`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              }}
            >
              {loan.badge && (
                <span
                  className="absolute top-4 right-4 text-xs px-2.5 py-1 rounded-full"
                  style={{ background: `${loan.badgeColor}22`, color: loan.badgeColor, fontFamily: "var(--font-mono)", fontWeight: 600 }}
                >
                  {loan.badge}
                </span>
              )}

              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                style={{ background: `${loan.accent}18` }}
              >
                <loan.icon size={22} style={{ color: loan.accent }} />
              </div>

              <h3 style={{ color: "var(--foreground)", fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: "1.1rem" }}>{loan.name}</h3>
              <p className="mt-1 mb-4 text-sm" style={{ color: "var(--muted-foreground)" }}>{loan.tagline}</p>

              <div className="flex gap-4 mb-5 pb-5" style={{ borderBottom: "1px solid var(--border)" }}>
                <div>
                  <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>{loan.rateLabel}</p>
                  <p style={{ color: loan.accent, fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: "1.4rem" }}>{loan.rate}</p>
                </div>
                <div style={{ borderLeft: "1px solid var(--border)", paddingLeft: "1rem" }}>
                  <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>Loan range</p>
                  <p style={{ color: "var(--foreground)", fontFamily: "var(--font-mono)", fontSize: "0.85rem", fontWeight: 500 }}>{loan.range}</p>
                </div>
              </div>

              <ul className="space-y-2 flex-1 mb-6">
                {loan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm" style={{ color: "var(--muted-foreground)" }}>
                    <CheckCircle size={14} style={{ color: loan.accent, flexShrink: 0 }} />
                    {f}
                  </li>
                ))}
              </ul>

              <motion.button
                whileTap={{ scale: 0.97 }}
                className="w-full py-3 rounded-xl text-sm"
                style={{
                  background: `${loan.accent}18`,
                  color: loan.accent,
                  fontWeight: 600,
                  border: `1px solid ${loan.accent}33`,
                  fontFamily: "var(--font-sans)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = `${loan.accent}28`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = `${loan.accent}18`;
                }}
              >
                Learn More →
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
