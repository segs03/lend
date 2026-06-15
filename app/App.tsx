import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { LoanCalculator } from "./components/LoanCalculator";
import { LoanCards } from "./components/LoanCards";
import { HowItWorks } from "./components/HowItWorks";
import { TrustStats } from "./components/TrustStats";
import { ApplicationForm } from "./components/ApplicationForm";
import { Menu, X, ArrowRight, TrendingUp, Shield, Clock } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(8, 13, 26, 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,212,180,0.1)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, var(--teal) 0%, #00b89e 100%)" }}>
            <TrendingUp size={16} style={{ color: "var(--navy-1)" }} />
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.2rem", color: "var(--foreground)" }}>
            Lendify
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Products", "Calculator", "How It Works", "Company"].map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="text-sm transition-colors"
              style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-sans)" }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "var(--teal)"}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "var(--muted-foreground)"}
            >
              {link}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href="#apply" className="text-sm" style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-sans)" }}>Sign In</a>
          <motion.a
            href="#apply"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-5 py-2 rounded-lg text-sm"
            style={{
              background: "linear-gradient(135deg, var(--teal) 0%, #00b89e 100%)",
              color: "var(--navy-1)",
              fontWeight: 700,
              fontFamily: "var(--font-sans)",
            }}
          >
            Get Started
          </motion.a>
        </div>

        <button className="md:hidden" style={{ color: "var(--foreground)" }} onClick={() => setOpen(o => !o)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{ background: "var(--navy-2)", borderTop: "1px solid var(--border)" }}
          >
            <div className="px-4 py-4 space-y-3">
              {["Products", "Calculator", "How It Works", "Company"].map(link => (
                <a key={link} href="#" className="block text-sm py-2" style={{ color: "var(--muted-foreground)" }} onClick={() => setOpen(false)}>
                  {link}
                </a>
              ))}
              <a
                href="#apply"
                onClick={() => setOpen(false)}
                className="block text-center py-3 rounded-xl text-sm mt-2"
                style={{ background: "var(--teal)", color: "var(--navy-1)", fontWeight: 700 }}
              >
                Apply Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function HeroSection() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.4], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-16 overflow-hidden">
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,212,180,0.12) 0%, transparent 70%)", filter: "blur(40px)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,162,39,0.1) 0%, transparent 70%)", filter: "blur(40px)" }}
      />

      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ opacity: 0.04 }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#00d4b4" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-12 pb-16"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs mb-6"
              style={{ background: "var(--teal-dim)", border: "1px solid var(--teal-glow)", color: "var(--teal)", fontFamily: "var(--font-mono)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--teal)" }} />
              Rates as low as 3.8% APR
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ fontFamily: "var(--font-display)", color: "var(--foreground)", lineHeight: 1.1 }}
            >
              <span style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)", fontWeight: 900, display: "block" }}>
                Smart loans
              </span>
              <span style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)", fontWeight: 900, display: "block", color: "var(--teal)", fontStyle: "italic" }}>
                for real life.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-6 text-lg leading-relaxed max-w-lg"
              style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-sans)" }}
            >
              Get the funding you need with transparent terms, instant decisions, and funds in your account within 24 hours. No surprises, ever.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <motion.a
                href="#apply"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl"
                style={{
                  background: "linear-gradient(135deg, var(--teal) 0%, #00b89e 100%)",
                  color: "var(--navy-1)",
                  fontWeight: 700,
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.95rem",
                  boxShadow: "0 0 40px var(--teal-glow)",
                }}
              >
                Apply Now
                <ArrowRight size={18} />
              </motion.a>
              <motion.a
                href="#calculator"
                whileHover={{ scale: 1.02 }}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-sm"
                style={{
                  background: "transparent",
                  border: "1px solid var(--border)",
                  color: "var(--foreground)",
                  fontFamily: "var(--font-sans)",
                  fontWeight: 500,
                }}
              >
                Check My Rate
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-8 flex items-center gap-6"
            >
              {[
                { icon: Shield, text: "Bank-level security" },
                { icon: Clock, text: "24h funding" },
                { icon: TrendingUp, text: "No prepayment fees" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-xs" style={{ color: "var(--muted-foreground)" }}>
                  <Icon size={13} style={{ color: "var(--teal)" }} />
                  {text}
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            id="calculator"
          >
            <LoanCalculator />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { name: "Marcus Reid", role: "Small Business Owner", text: "Got approved in minutes, had $45K in my account the next day. Lendify made expanding my restaurant possible.", rating: 5, avatar: "MR" },
    { name: "Priya Sharma", role: "Software Engineer", text: "Consolidated 4 credit cards into one clean payment. Saved over $340/month. Couldn't be happier.", rating: 5, avatar: "PS" },
    { name: "James Kowalski", role: "Homeowner", text: "The home equity loan process was seamless. My advisor walked me through every step.", rating: 5, avatar: "JK" },
  ];

  return (
    <section className="py-24 px-4 md:px-8" style={{ background: "var(--navy-2)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs tracking-widest mb-4 block" style={{ color: "var(--gold)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
            Testimonials
          </span>
          <h2 style={{ fontFamily: "var(--font-display)", color: "var(--foreground)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700 }}>
            Trusted by thousands
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl p-6"
              style={{ background: "var(--navy-3)", border: "1px solid var(--border)" }}
            >
              <div className="flex gap-1 mb-4">
                {Array(r.rating).fill(0).map((_, j) => (
                  <span key={j} style={{ color: "var(--gold)", fontSize: "0.85rem" }}>★</span>
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--foreground)" }}>"{r.text}"</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs"
                  style={{ background: "var(--teal-dim)", color: "var(--teal)", fontFamily: "var(--font-mono)", fontWeight: 600 }}
                >
                  {r.avatar}
                </div>
                <div>
                  <p className="text-sm" style={{ color: "var(--foreground)", fontWeight: 600 }}>{r.name}</p>
                  <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>{r.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 px-4 md:px-8" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, var(--teal) 0%, #00b89e 100%)" }}>
                <TrendingUp size={14} style={{ color: "var(--navy-1)" }} />
              </div>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--foreground)" }}>Lendify</span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
              Transparent lending for the modern world. Member FDIC.
            </p>
          </div>
          {[
            { title: "Products", links: ["Personal Loans", "Home Equity", "Auto Loans", "Business", "Student"] },
            { title: "Company", links: ["About", "Careers", "Press", "Blog", "Contact"] },
            { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Disclosures", "Accessibility"] },
          ].map(col => (
            <div key={col.title}>
              <p className="text-xs mb-4" style={{ color: "var(--foreground)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{col.title}</p>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs"
                      style={{ color: "var(--muted-foreground)" }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "var(--teal)"}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "var(--muted-foreground)"}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-2" style={{ borderTop: "1px solid var(--border)" }}>
          <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>© 2026 Lendify Inc. All rights reserved.</p>
          <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>Loans subject to credit approval. Rates and terms may vary.</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div style={{ background: "var(--navy-1)", fontFamily: "var(--font-sans)", scrollBehavior: "smooth" }}>
      {/* MARKER-MAKE-KIT-INVOKED */}
      <Navbar />
      <HeroSection />
      <TrustStats />
      <LoanCards />
      <HowItWorks />
      <Testimonials />
      <ApplicationForm />
      <Footer />

      <style>{`
        * { scrollbar-width: none; }
        *::-webkit-scrollbar { display: none; }
        :root { scroll-behavior: smooth; }

        [data-slot="slider-track"] { background: var(--navy-4) !important; }
        [data-slot="slider-range"] { background: linear-gradient(to right, var(--teal), #00b89e) !important; }
        [data-slot="slider-thumb"] {
          background: var(--teal) !important;
          border-color: var(--navy-1) !important;
          box-shadow: 0 0 12px var(--teal-glow) !important;
        }

        input::placeholder { color: var(--muted-foreground) !important; opacity: 0.6; }
        input:focus { border-color: var(--teal) !important; box-shadow: 0 0 0 3px var(--teal-dim) !important; outline: none; }
      `}</style>
    </div>
  );
}