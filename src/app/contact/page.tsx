"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import { services } from "@/lib/data";
import GlassCard from "@/components/GlassCard";
import SectionHeading from "@/components/SectionHeading";
import PageTransition from "@/components/PageTransition";

export default function ContactPage() {
  const { t } = useLocale();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClasses =
    "w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:border-primary/50 focus:shadow-glow-sm transition-all duration-300 font-manrope text-sm";

  return (
    <PageTransition>
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title={t.contact.title}
            accent={t.contact.titleAccent}
            subtitle={t.contact.subtitle}
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
            {/* Form */}
            <div className="lg:col-span-3">
              <GlassCard hover={false} className="p-8 md:p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/50 text-xs mb-2 font-medium">
                        {t.contact.name}
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className={inputClasses}
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs mb-2 font-medium">
                        {t.contact.email}
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className={inputClasses}
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/50 text-xs mb-2 font-medium">
                        {t.contact.company}
                      </label>
                      <input
                        type="text"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className={inputClasses}
                        placeholder="Company Inc."
                      />
                    </div>
                    <div>
                      <label className="block text-white/50 text-xs mb-2 font-medium">
                        {t.contact.service}
                      </label>
                      <select
                        value={formState.service}
                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                        className={`${inputClasses} appearance-none cursor-pointer`}
                      >
                        <option value="" className="bg-dark">
                          --
                        </option>
                        {services.map((s) => (
                          <option key={s.key} value={s.key} className="bg-dark">
                            {t.services[s.key]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/50 text-xs mb-2 font-medium">
                      {t.contact.message}
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className={`${inputClasses} resize-none`}
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-4 rounded-xl font-syne font-bold text-lg transition-all duration-300 ${
                      submitted
                        ? "bg-green-500/20 text-green-400 border border-green-500/30"
                        : "bg-primary hover:bg-primary-light text-white shadow-glow hover:shadow-glow"
                    }`}
                    disabled={submitted}
                  >
                    {submitted ? "✓ Sent!" : t.contact.send}
                  </motion.button>
                </form>
              </GlassCard>
            </div>

            {/* Payment Methods */}
            <div className="lg:col-span-2 space-y-6">
              <GlassCard delay={0.2} className="p-8">
                <h3 className="font-syne font-bold text-xl mb-4">{t.contact.payment}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-6">
                  {t.contact.paymentNote}
                </p>

                <div className="space-y-4">
                  {/* USDT */}
                  <div className="glass rounded-xl p-5 group hover:border-green-500/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                        ₮
                      </div>
                      <div>
                        <h4 className="font-bold text-sm">USDT (Tether)</h4>
                        <p className="text-white/40 text-xs mt-0.5">TRC-20 / ERC-20</p>
                      </div>
                    </div>
                  </div>

                  {/* Euro */}
                  <div className="glass rounded-xl p-5 group hover:border-blue-500/30 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                        €
                      </div>
                      <div>
                        <h4 className="font-bold text-sm">Euro Transfer</h4>
                        <p className="text-white/40 text-xs mt-0.5">SEPA / International Wire</p>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>

              {/* Quick contact info */}
              <GlassCard delay={0.3} className="p-8">
                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-primary">✉</span>
                    <span className="text-white/60">contact@performice.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-primary">◎</span>
                    <span className="text-white/60">Available worldwide</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
