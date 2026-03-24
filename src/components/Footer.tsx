"use client";

import { motion } from "framer-motion";

const EMAIL = "hello@weirongchen.design";
const LINKEDIN = "https://www.linkedin.com/in/weirongchen";

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-bark/10 bg-gradient-to-b from-[#F5F0E8] to-[#EDE4D8] px-6 py-24 sm:py-32"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            id="contact-heading"
            className="text-sm font-medium tracking-[0.2em] text-bark/70 uppercase"
          >
            Contact
          </h2>
          <p className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-bark sm:text-4xl">
            Let&apos;s make something thoughtful together.
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-stone">
            I&apos;m always happy to chat about product design, healthcare
            experiences, or a good pour-over. Reach out anytime.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <a
              href={`mailto:${EMAIL}`}
              className="text-lg font-medium text-bark underline decoration-warm-blush/50 underline-offset-4 transition-colors hover:decoration-warm-blush"
            >
              {EMAIL}
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-medium text-bark/90 underline decoration-bark/20 underline-offset-4 transition-colors hover:text-bark hover:decoration-warm-blush/60"
            >
              LinkedIn
            </a>
          </div>

          <motion.a
            href={`mailto:${EMAIL}?subject=Let%E2%80%99s%20grab%20coffee`}
            className="mt-12 inline-flex items-center justify-center rounded-full bg-bark px-8 py-3.5 text-base font-medium text-warm-cream shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
          >
            Let&apos;s grab coffee
          </motion.a>
        </motion.div>

        <p className="mt-20 text-center text-xs text-stone">
          © {new Date().getFullYear()} Weirong Chen. Crafted with care.
        </p>
      </div>
    </footer>
  );
}
