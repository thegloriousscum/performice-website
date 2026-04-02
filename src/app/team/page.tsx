"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import { teamMembers } from "@/lib/data";
import SectionHeading from "@/components/SectionHeading";
import PageTransition from "@/components/PageTransition";

export default function TeamPage() {
  const { t, locale } = useLocale();

  return (
    <PageTransition>
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title={t.team.title}
            accent={t.team.titleAccent}
            subtitle={t.team.subtitle}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -8 }}
                className="glass electric-hover rounded-2xl p-8 text-center group cursor-default"
              >
                {/* Avatar */}
                <div className="relative mx-auto w-24 h-24 mb-6">
                  <div className={`w-full h-full rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300`}>
                    {member.emoji}
                  </div>
                  {/* Glow ring on hover */}
                  <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${member.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
                </div>

                <h3 className="font-syne font-bold text-lg">{member.name}</h3>
                <p className="text-white/50 text-sm mt-2 font-manrope">
                  {member.role[locale]}
                </p>

                {/* Bottom accent line */}
                <div className="mt-6 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-700 mx-auto" />
              </motion.div>
            ))}
          </div>

          {/* Easter egg */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-16 text-white/10 text-xs font-mono"
          >
            &ldquo;Alone we are smart. Together, we are brilliant.&rdquo;
          </motion.p>
        </div>
      </section>
    </PageTransition>
  );
}
