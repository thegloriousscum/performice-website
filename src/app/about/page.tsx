"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import GlassCard from "@/components/GlassCard";
import SectionHeading from "@/components/SectionHeading";
import PageTransition from "@/components/PageTransition";

export default function AboutPage() {
  const { t } = useLocale();

  const values = [
    { title: t.about.value1, desc: t.about.value1Desc, icon: "⚡" },
    { title: t.about.value2, desc: t.about.value2Desc, icon: "🎨" },
    { title: t.about.value3, desc: t.about.value3Desc, icon: "🔍" },
    { title: t.about.value4, desc: t.about.value4Desc, icon: "📈" },
  ];

  return (
    <PageTransition>
      {/* Story Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title={t.about.title} subtitle={t.about.subtitle} />

          <div className="max-w-3xl mx-auto space-y-8">
            {[t.about.story1, t.about.story2, t.about.story3].map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="text-white/60 text-lg leading-relaxed font-manrope"
              >
                {text}
              </motion.p>
            ))}
          </div>

          {/* Timeline accent */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-px h-32 bg-gradient-to-b from-primary to-transparent mx-auto mt-16 origin-top"
          />
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding pt-0">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title={t.about.valuesTitle} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {values.map((value, i) => (
              <GlassCard key={i} delay={i * 0.1} className="p-8">
                <span className="text-3xl mb-4 block">{value.icon}</span>
                <h3 className="font-syne font-bold text-xl mb-3">{value.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{value.desc}</p>
              </GlassCard>
            ))}
          </div>

          {/* Easter egg */}
          <div className="mt-20 text-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block glass rounded-full px-6 py-3"
            >
              <span className="text-white/20 text-xs font-mono">
                est. with ❤️ and lots of ☕
              </span>
            </motion.div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
