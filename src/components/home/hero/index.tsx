"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { Button } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { useRef } from "react"

const Hero = () => {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start start", "end start"],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 80])

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section
      ref={rootRef}
      className="relative min-h-[100svh] w-full overflow-hidden border-b border-ui-border-base bg-white"
    >
      <motion.div
        aria-hidden
        style={shouldReduceMotion ? undefined : { y: backgroundY }}
        className="absolute inset-0 will-change-transform"
      >
        <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(37,99,235,0.14),transparent_55%),radial-gradient(900px_circle_at_70%_30%,rgba(34,197,94,0.10),transparent_50%),radial-gradient(800px_circle_at_50%_90%,rgba(0,0,0,0.06),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.3),rgba(255,255,255,0.95))]" />
      </motion.div>

      <div className="relative content-container flex min-h-[100svh] flex-col justify-center py-16 small:py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={containerVariants}
          className="max-w-3xl"
        >
          <motion.p
            variants={itemVariants}
            className="txt-small-plus text-ui-fg-subtle"
          >
            Corporate-grade commerce experiences
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="mt-4 text-4xl font-semibold tracking-tight text-ui-fg-base small:text-6xl"
          >
            Build a modern storefront with bold typography and clean motion.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 text-base text-ui-fg-subtle small:text-lg"
          >
            Minimal layout, generous white space, and subtle interactions designed to feel premium on every device.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-col gap-3 small:flex-row"
          >
            <LocalizedClientLink href="/store">
              <Button
                variant="primary"
                className="h-11 px-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                Shop now
              </Button>
            </LocalizedClientLink>
            <LocalizedClientLink href="/collections">
              <Button
                variant="secondary"
                className="h-11 px-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                Explore collections
              </Button>
            </LocalizedClientLink>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-12">
            <div className="grid grid-cols-1 gap-3 small:grid-cols-3">
              <div className="rounded-rounded border border-ui-border-base bg-white/70 backdrop-blur px-5 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-ui-border-strong will-change-transform">
                <p className="text-sm font-medium text-ui-fg-base">Reveal animations</p>
                <p className="mt-1 text-sm text-ui-fg-subtle">Fade + slide on scroll</p>
              </div>
              <div className="rounded-rounded border border-ui-border-base bg-white/70 backdrop-blur px-5 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-ui-border-strong will-change-transform">
                <p className="text-sm font-medium text-ui-fg-base">Premium spacing</p>
                <p className="mt-1 text-sm text-ui-fg-subtle">Minimal & breathable</p>
              </div>
              <div className="rounded-rounded border border-ui-border-base bg-white/70 backdrop-blur px-5 py-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-ui-border-strong will-change-transform">
                <p className="text-sm font-medium text-ui-fg-base">Responsive first</p>
                <p className="mt-1 text-sm text-ui-fg-subtle">Mobile to desktop</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
