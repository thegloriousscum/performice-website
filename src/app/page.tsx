"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useLocale } from "@/lib/i18n";
import { services, teamMembers } from "@/lib/data";
import GlassCard from "@/components/GlassCard";
import SectionHeading from "@/components/SectionHeading";
import StatsCounter from "@/components/StatsCounter";
import PageTransition from "@/components/PageTransition";

function Hero() {
  const { t } = useLocale();

  return (
    <section className="relative min-h-[90vh] flex items-center section-padding overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/3 w-64 h-64 bg-primary/10 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-accent/10 rounded-full blur-[60px]"
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Overline */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "3rem" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-0.5 bg-gradient-to-r from-primary to-accent mb-8"
          />

          <h1 className="font-syne font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.95] tracking-tight">
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="block text-white/90"
            >
              {t.hero.title1}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="block text-gradient"
            >
              {t.hero.title2}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="block text-white/90"
            >
              {t.hero.title3}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="block text-gradient"
            >
              {t.hero.title4}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-8 text-white/50 text-lg md:text-xl max-w-xl leading-relaxed"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-glow hover:shadow-glow"
            >
              {t.hero.cta}
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 glass electric-hover text-white/80 hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300"
            >
              {t.hero.cta2}
            </Link>
          </motion.div>
        </motion.div>

        {/* Easter egg: Hidden cursor trail text */}
        <div className="absolute bottom-4 right-4 text-[8px] text-white/5 select-none font-mono">
          &lt;/dream&gt;
        </div>
      </div>
    </section>
  );
}

function ServicesOverview() {
  const { t } = useLocale();

  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title={t.services.title} subtitle={t.services.subtitle} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 6).map((service, i) => {
            const svc = t.services as Record<string, string>;
            const name = svc[service.key];
            const desc = svc[`${service.key}Desc`];
            return (
              <GlassCard key={service.key} delay={i * 0.1} className="p-8">
                <span className="text-4xl mb-4 block">{service.icon}</span>
                <h3 className="font-syne font-bold text-xl mb-3">{name}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
              </GlassCard>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-semibold"
          >
            {t.hero.cta2} &rarr;
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function TeamTeaser() {
  const { t, locale } = useLocale();

  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={t.team.title}
          accent={t.team.titleAccent}
          subtitle={t.team.subtitle}
        />

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {teamMembers.slice(0, 6).map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ scale: 1.05 }}
              className="glass electric-hover rounded-2xl p-6 text-center w-40 md:w-48"
            >
              <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center text-2xl mb-3`}>
                {member.emoji}
              </div>
              <h4 className="font-syne font-bold text-sm">{member.name}</h4>
              <p className="text-white/40 text-xs mt-1">
                {member.role[locale]}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <Link
            href="/team"
            className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors font-semibold"
          >
            {t.nav.team} &rarr;
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <ServicesOverview />
      <StatsCounter />
      <TeamTeaser />
    </PageTransition>
  );
}
