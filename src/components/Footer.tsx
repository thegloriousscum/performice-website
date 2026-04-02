"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="font-syne font-extrabold text-2xl">
              PERFOR<span className="text-gradient">MICE</span>
            </Link>
            <p className="mt-4 text-white/40 text-sm leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            {[
              { href: "/", label: t.nav.home },
              { href: "/services", label: t.nav.services },
              { href: "/team", label: t.nav.team },
              { href: "/about", label: t.nav.about },
              { href: "/contact", label: t.nav.contact },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/40 hover:text-white transition-colors text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Contact hint */}
          <div className="flex flex-col gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 glass electric-hover rounded-full px-6 py-3 text-sm font-medium w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              {t.contact.title} {t.contact.titleAccent}
            </Link>
            {/* Easter egg: Konami hint */}
            <p className="text-white/10 text-[10px] select-none" title="Try the Konami code...">
              ↑↑↓↓←→←→BA
            </p>
          </div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1 }}
          className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent my-12"
        />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} PERFORMICE. {t.footer.rights}
          </p>
          <p className="text-white/20 text-[10px] font-mono">
            Engineered with precision
          </p>
        </div>
      </div>
    </footer>
  );
}
