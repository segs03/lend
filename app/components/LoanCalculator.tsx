import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Slider } from "./ui/slider";

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function formatCurrency(val: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(val);
}

function buildSchedule(principal: number, annualRate: number, months: number) {
  const r = annualRate / 100 / 12;
  const payment = r === 0 ? principal / months : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const data: { month: number; balance: number; interest: number; principal: number }[] = [];
  let balance = principal;
  for (let i = 1; i <= months; i++) {
    const interest = balance * r;
    const principalPaid = payment - interest;
    balance = Math.max(0, balance - principalPaid);
    if (i % Math.ceil(months / 12) === 0 || i === months) {
      data.push({ month: i, balance: Math.round(balance), interest: Math.round(interest), principal: Math.round(principalPaid) });
    }
  }
  return { payment, totalPaid: payment * months, totalInterest: payment * months - principal, data };
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-lg border px-3 py-2 text-xs" style={{ background: "var(--navy-3)", borderColor: "var(--teal-glow)", color: "var(--foreground)" }}>
        <p style={{ color: "var(--teal)" }}>Balance: {formatCurrency(payload[0]?.value ?? 0)}</p>
      </div>
    );
  }
  return null;
};

export function LoanCalculator() {
  const [amount, setAmount] = useState(25000);
  const [term, setTerm] = useState(36);
  const [rate, setRate] = useState(8.5);
  const [result, setResult] = useState(buildSchedule(25000, 8.5, 36));

  useEffect(() => {
    setResult(buildSchedule(amount, rate, term));
  }, [amount, term, rate]);

  return (
    <div className="w-full rounded-2xl overflow-hidden" style={{ background: "var(--navy-2)", border: "1px solid var(--teal-dim)" }}>
      <div className="p-6 md:p-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="space-y-7">
            <div>
              <div className="flex justify-between mb-3">
                <span className="text-sm" style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-mono)" }}>Loan Amount</span>
                <motion.span
                  key={amount}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ color: "var(--teal)", fontFamily: "var(--font-mono)", fontSize: "0.9rem" }}
                >
                  {formatCurrency(amount)}
                </motion.span>
              </div>
              <Slider
                min={1000} max={100000} step={500}
                value={[amount]}
                onValueChange={([v]) => setAmount(v)}
                className="loan-slider"
              />
              <div className="flex justify-between mt-1.5">
                <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>$1K</span>
                <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>$100K</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-3">
                <span className="text-sm" style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-mono)" }}>Loan Term</span>
                <motion.span
                  key={term}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ color: "var(--teal)", fontFamily: "var(--font-mono)", fontSize: "0.9rem" }}
                >
                  {term} months
                </motion.span>
              </div>
              <Slider
                min={6} max={84} step={6}
                value={[term]}
                onValueChange={([v]) => setTerm(v)}
              />
              <div className="flex justify-between mt-1.5">
                <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>6 mo</span>
                <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>84 mo</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-3">
                <span className="text-sm" style={{ color: "var(--muted-foreground)", fontFamily: "var(--font-mono)" }}>Interest Rate</span>
                <motion.span
                  key={rate}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ color: "var(--gold)", fontFamily: "var(--font-mono)", fontSize: "0.9rem" }}
                >
                  {rate.toFixed(1)}% APR
                </motion.span>
              </div>
              <Slider
                min={3} max={25} step={0.5}
                value={[rate]}
                onValueChange={([v]) => setRate(v)}
              />
              <div className="flex justify-between mt-1.5">
                <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>3%</span>
                <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>25%</span>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="flex flex-col justify-between gap-5">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Monthly Payment", value: formatCurrency(result.payment), color: "var(--teal)" },
                { label: "Total Interest", value: formatCurrency(result.totalInterest), color: "var(--gold)" },
                { label: "Total Repaid", value: formatCurrency(result.totalPaid), color: "var(--foreground)" },
                { label: "Loan Period", value: `${term} months`, color: "var(--foreground)" },
              ].map(({ label, value, color }) => (
                <motion.div
                  key={label}
                  layout
                  className="rounded-xl p-4"
                  style={{ background: "var(--navy-3)" }}
                >
                  <p className="text-xs mb-1" style={{ color: "var(--muted-foreground)" }}>{label}</p>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={value}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      style={{ color, fontFamily: "var(--font-mono)", fontSize: "1rem", fontWeight: 600 }}
                    >
                      {value}
                    </motion.p>
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>

            <div style={{ height: 120 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={result.data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--teal)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--teal)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" hide />
                  <YAxis hide />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="balance"
                    stroke="var(--teal)"
                    strokeWidth={2}
                    fill="url(#balanceGrad)"
                    isAnimationActive={true}
                    animationDuration={500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="mt-6 w-full py-4 rounded-xl text-sm tracking-wide"
          style={{
            background: "linear-gradient(135deg, var(--teal) 0%, #00b89e 100%)",
            color: "var(--navy-1)",
            fontFamily: "var(--font-sans)",
            fontWeight: 700,
            letterSpacing: "0.04em",
          }}
        >
          Apply for This Loan
        </motion.button>
      </div>
    </div>
  );
}
