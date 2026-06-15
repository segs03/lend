import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Check, User, DollarSign, Building2 } from "lucide-react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

const steps = [
  { id: 1, title: "Personal Info", icon: User },
  { id: 2, title: "Loan Details", icon: DollarSign },
  { id: 3, title: "Employment", icon: Building2 },
];

const loanPurposes = ["Debt Consolidation", "Home Improvement", "Auto Purchase", "Medical Expenses", "Business", "Education", "Other"];

export function ApplicationForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    amount: "", purpose: "", term: "",
    employer: "", income: "", employment: "full-time",
  });

  const update = (key: string, val: string) => setForm(prev => ({ ...prev, [key]: val }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) { setStep(s => s + 1); return; }
    setSubmitted(true);
  };

  return (
    <section className="py-24 px-4 md:px-8" id="apply">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="text-xs tracking-widest mb-4 block" style={{ color: "var(--teal)", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
            Apply Now
          </span>
          <h2 style={{ fontFamily: "var(--font-display)", color: "var(--foreground)", fontSize: "clamp(2rem, 4vw, 2.75rem)", fontWeight: 700 }}>
            Start your application
          </h2>
          <p className="mt-3 text-sm" style={{ color: "var(--muted-foreground)" }}>Takes less than 5 minutes. No hard credit pull until you accept an offer.</p>
        </motion.div>

        <div className="rounded-2xl overflow-hidden" style={{ background: "var(--navy-2)", border: "1px solid var(--border)" }}>
          {/* Step indicator */}
          <div className="flex items-center p-6 pb-0 gap-2">
            {steps.map((s, i) => (
              <div key={s.id} className="flex items-center gap-2 flex-1">
                <motion.div
                  animate={{
                    background: step > s.id ? "var(--teal)" : step === s.id ? "var(--teal-dim)" : "var(--navy-4)",
                    borderColor: step >= s.id ? "var(--teal)" : "var(--navy-4)",
                  }}
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ border: "2px solid", transition: "all 0.3s" }}
                >
                  {step > s.id
                    ? <Check size={14} style={{ color: "var(--navy-1)" }} />
                    : <s.icon size={14} style={{ color: step === s.id ? "var(--teal)" : "var(--muted-foreground)" }} />
                  }
                </motion.div>
                <span className="text-xs hidden sm:block" style={{ color: step >= s.id ? "var(--foreground)" : "var(--muted-foreground)", fontWeight: step === s.id ? 600 : 400 }}>
                  {s.title}
                </span>
                {i < steps.length - 1 && (
                  <div className="flex-1 h-px mx-2" style={{ background: step > s.id ? "var(--teal)" : "var(--navy-4)" }} />
                )}
              </div>
            ))}
          </div>

          <div className="p-6 pt-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                    style={{ background: "var(--teal-dim)", border: "2px solid var(--teal)" }}
                  >
                    <Check size={36} style={{ color: "var(--teal)" }} />
                  </motion.div>
                  <h3 style={{ fontFamily: "var(--font-display)", color: "var(--foreground)", fontSize: "1.8rem", fontWeight: 700 }}>Application Received!</h3>
                  <p className="mt-3 text-sm" style={{ color: "var(--muted-foreground)" }}>
                    We'll review your application and reach out within 24 hours with a personalized offer.
                  </p>
                  <div className="mt-6 p-4 rounded-xl text-sm" style={{ background: "var(--navy-3)", color: "var(--muted-foreground)" }}>
                    Reference: <span style={{ color: "var(--teal)", fontFamily: "var(--font-mono)" }}>LN-{Math.floor(Math.random() * 900000 + 100000)}</span>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key={`step-${step}`}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  {step === 1 && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm mb-2 block" style={{ color: "var(--muted-foreground)" }}>First Name</Label>
                          <Input
                            value={form.firstName} onChange={e => update("firstName", e.target.value)}
                            placeholder="Sarah" required
                            style={{ background: "var(--navy-3)", borderColor: "var(--border)", color: "var(--foreground)" }}
                          />
                        </div>
                        <div>
                          <Label className="text-sm mb-2 block" style={{ color: "var(--muted-foreground)" }}>Last Name</Label>
                          <Input
                            value={form.lastName} onChange={e => update("lastName", e.target.value)}
                            placeholder="Mitchell" required
                            style={{ background: "var(--navy-3)", borderColor: "var(--border)", color: "var(--foreground)" }}
                          />
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm mb-2 block" style={{ color: "var(--muted-foreground)" }}>Email Address</Label>
                        <Input
                          type="email" value={form.email} onChange={e => update("email", e.target.value)}
                          placeholder="sarah@example.com" required
                          style={{ background: "var(--navy-3)", borderColor: "var(--border)", color: "var(--foreground)" }}
                        />
                      </div>
                      <div>
                        <Label className="text-sm mb-2 block" style={{ color: "var(--muted-foreground)" }}>Phone Number</Label>
                        <Input
                          type="tel" value={form.phone} onChange={e => update("phone", e.target.value)}
                          placeholder="+1 (555) 000-0000" required
                          style={{ background: "var(--navy-3)", borderColor: "var(--border)", color: "var(--foreground)" }}
                        />
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <div>
                        <Label className="text-sm mb-2 block" style={{ color: "var(--muted-foreground)" }}>Loan Amount</Label>
                        <Input
                          type="number" value={form.amount} onChange={e => update("amount", e.target.value)}
                          placeholder="25000" min="1000" max="500000" required
                          style={{ background: "var(--navy-3)", borderColor: "var(--border)", color: "var(--foreground)" }}
                        />
                      </div>
                      <div>
                        <Label className="text-sm mb-2 block" style={{ color: "var(--muted-foreground)" }}>Loan Purpose</Label>
                        <div className="grid grid-cols-3 gap-2">
                          {loanPurposes.map(p => (
                            <button
                              key={p} type="button"
                              onClick={() => update("purpose", p)}
                              className="py-2 px-3 rounded-lg text-xs transition-all"
                              style={{
                                background: form.purpose === p ? "var(--teal-dim)" : "var(--navy-3)",
                                border: `1px solid ${form.purpose === p ? "var(--teal)" : "var(--border)"}`,
                                color: form.purpose === p ? "var(--teal)" : "var(--muted-foreground)",
                                fontFamily: "var(--font-sans)",
                              }}
                            >
                              {p}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm mb-2 block" style={{ color: "var(--muted-foreground)" }}>Preferred Term</Label>
                        <div className="flex gap-2">
                          {["12 mo", "24 mo", "36 mo", "48 mo", "60 mo"].map(t => (
                            <button
                              key={t} type="button"
                              onClick={() => update("term", t)}
                              className="flex-1 py-2 rounded-lg text-xs transition-all"
                              style={{
                                background: form.term === t ? "var(--teal-dim)" : "var(--navy-3)",
                                border: `1px solid ${form.term === t ? "var(--teal)" : "var(--border)"}`,
                                color: form.term === t ? "var(--teal)" : "var(--muted-foreground)",
                                fontFamily: "var(--font-mono)",
                              }}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <div>
                        <Label className="text-sm mb-2 block" style={{ color: "var(--muted-foreground)" }}>Employer Name</Label>
                        <Input
                          value={form.employer} onChange={e => update("employer", e.target.value)}
                          placeholder="Acme Corp" required
                          style={{ background: "var(--navy-3)", borderColor: "var(--border)", color: "var(--foreground)" }}
                        />
                      </div>
                      <div>
                        <Label className="text-sm mb-2 block" style={{ color: "var(--muted-foreground)" }}>Annual Income</Label>
                        <Input
                          type="number" value={form.income} onChange={e => update("income", e.target.value)}
                          placeholder="85000" min="0" required
                          style={{ background: "var(--navy-3)", borderColor: "var(--border)", color: "var(--foreground)" }}
                        />
                      </div>
                      <div>
                        <Label className="text-sm mb-2 block" style={{ color: "var(--muted-foreground)" }}>Employment Status</Label>
                        <div className="flex gap-2">
                          {["Full-time", "Part-time", "Self-employed", "Retired"].map(s => (
                            <button
                              key={s} type="button"
                              onClick={() => update("employment", s.toLowerCase())}
                              className="flex-1 py-2 rounded-lg text-xs transition-all"
                              style={{
                                background: form.employment === s.toLowerCase() ? "var(--gold-dim)" : "var(--navy-3)",
                                border: `1px solid ${form.employment === s.toLowerCase() ? "var(--gold)" : "var(--border)"}`,
                                color: form.employment === s.toLowerCase() ? "var(--gold)" : "var(--muted-foreground)",
                                fontFamily: "var(--font-sans)",
                              }}
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  <div className="flex gap-3 pt-2">
                    {step > 1 && (
                      <button
                        type="button"
                        onClick={() => setStep(s => s - 1)}
                        className="px-5 py-3 rounded-xl text-sm"
                        style={{ background: "var(--navy-3)", color: "var(--muted-foreground)", border: "1px solid var(--border)", fontFamily: "var(--font-sans)" }}
                      >
                        Back
                      </button>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="flex-1 py-3 rounded-xl text-sm flex items-center justify-center gap-2"
                      style={{
                        background: "linear-gradient(135deg, var(--teal) 0%, #00b89e 100%)",
                        color: "var(--navy-1)",
                        fontWeight: 700,
                        fontFamily: "var(--font-sans)",
                      }}
                    >
                      {step === 3 ? "Submit Application" : "Continue"}
                      <ChevronRight size={16} />
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
