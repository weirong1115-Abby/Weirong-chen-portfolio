"use client";

import { motion } from "framer-motion";

const PROJECTS = [
  {
    name: "Care Companion",
    description: "Helping families coordinate care without the overwhelm.",
    tags: ["UX Research", "Mobile", "Healthcare"],
    imageClass:
      "from-[#8B9A87]/30 via-[#C4B8A8]/40 to-[#E8E4DF]",
  },
  {
    name: "Clarity Portal",
    description: "A patient portal where answers feel findable, not buried.",
    tags: ["Information architecture", "Accessibility", "Web"],
    imageClass:
      "from-[#D4A574]/25 via-[#E6D4C3]/50 to-[#F5F0E8]",
  },
  {
    name: "Gentle Steps",
    description: "Wellness habits framed as small, compassionate wins.",
    tags: ["Product strategy", "UI", "Wellness"],
    imageClass:
      "from-[#9A9590]/35 via-[#C9B8A8]/35 to-[#E8E4DF]",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export function CaseStudies() {
  return (
    <section
      id="work"
      className="relative z-10 mx-auto max-w-3xl px-6 py-28 sm:py-36"
      aria-labelledby="work-heading"
    >
      <motion.h2
        id="work-heading"
        className="mb-4 text-sm font-medium tracking-[0.2em] text-stone uppercase"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        Selected work
      </motion.h2>
      <motion.p
        className="mb-20 max-w-lg text-2xl font-medium leading-snug text-bark sm:text-3xl"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.05 }}
      >
        Case studies rooted in real people, messy problems, and calm interfaces.
      </motion.p>

      <ul className="flex flex-col gap-24 sm:gap-32">
        {PROJECTS.map((project) => (
          <motion.li
            key={project.name}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-12% 0px" }}
          >
            <article className="group block">
              <div
                className={`relative mb-8 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-gradient-to-br shadow-sm ring-1 ring-black/5 transition-shadow duration-500 group-hover:shadow-md ${project.imageClass}`}
              >
                <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%2760%27%20height%2760%27%20xmlns%3D%27http://www.w3.org/2000/svg%27%3E%3Cpath%20d%27M30%200L60%2030L30%2060L0%2030z%27%20fill%3D%27none%27%20stroke%3D%27%23000%27%20stroke-opacity%3D%270.04%27%20stroke-width%3D%271%27/%3E%3C/svg%3E')] opacity-40" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-bark sm:text-2xl">
                {project.name}
              </h3>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-stone">
                {project.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-bark/5 px-3 py-1 text-xs font-medium text-bark/80"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
