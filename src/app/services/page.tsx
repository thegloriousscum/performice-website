"use client";

import { useLocale } from "@/lib/i18n";
import { services } from "@/lib/data";
import GlassCard from "@/components/GlassCard";
import SectionHeading from "@/components/SectionHeading";
import PageTransition from "@/components/PageTransition";

export default function ServicesPage() {
  const { t } = useLocale();

  return (
    <PageTransition>
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title={t.services.title} subtitle={t.services.subtitle} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const svc = t.services as Record<string, string>;
              const name = svc[service.key];
              const desc = svc[`${service.key}Desc`];
              return (
                <GlassCard key={service.key} delay={i * 0.08} className="p-8 group">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </span>
                    <span className="text-white/10 font-syne font-bold text-6xl leading-none select-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-syne font-bold text-xl mb-3 group-hover:text-gradient transition-all duration-300">
                    {name}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed">{desc}</p>

                  {/* Hover glow bar */}
                  <div className="mt-6 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-primary to-accent transition-all duration-500" />
                </GlassCard>
              );
            })}
          </div>

          {/* Easter egg: hidden service */}
          <div className="mt-8 text-center">
            <span className="text-white/5 text-[10px] font-mono select-none cursor-help" title="Secret service: Making your competitors jealous since day one">
              Service #12: [REDACTED]
            </span>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
