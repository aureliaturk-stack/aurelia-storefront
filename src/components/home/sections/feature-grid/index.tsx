"use client"

import { motion, useReducedMotion } from "framer-motion"

const FeatureGrid = () => {
  const shouldReduceMotion = useReducedMotion()

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  }

  return (
    <section className="w-full bg-white">
      <div className="content-container py-16 small:py-24">
        <motion.div
          initial={shouldReduceMotion ? undefined : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.4 }}
          variants={container}
        >
          <motion.div variants={item} className="max-w-2xl">
            <p className="txt-small-plus text-ui-fg-subtle">Designed like a corporate site, built like commerce.</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ui-fg-base small:text-4xl">
              Clean structure. Premium motion. Measurable impact.
            </h2>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-4 small:grid-cols-3">
            {[
              {
                title: "Scroll reveal",
                description: "Sections fade in and slide up with a consistent rhythm.",
              },
              {
                title: "Hover micro-interactions",
                description: "Soft lift, border emphasis, and crisp focus states.",
              },
              {
                title: "Modular components",
                description: "Composable blocks that fit the Medusa/Next structure.",
              },
            ].map((f) => (
              <motion.div
                key={f.title}
                variants={item}
                className="rounded-rounded border border-ui-border-base bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-ui-border-strong hover:shadow-md will-change-transform"
              >
                <p className="text-sm font-medium text-ui-fg-base">{f.title}</p>
                <p className="mt-2 text-sm text-ui-fg-subtle">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FeatureGrid
