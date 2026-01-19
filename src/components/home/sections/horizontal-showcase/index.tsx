"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { useRef } from "react"

type Card = {
  id: string
  title: string
  href: string
  body?: string
}

const HorizontalShowcase = ({
  collections,
}: {
  collections: HttpTypes.StoreCollection[]
}) => {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLDivElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const translateX = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"])

  const headerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.02,
      },
    },
  }

  const headerItem = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
  }

  const cards: Card[] = (collections || [])
    .filter((c) => !!c.handle)
    .slice(0, 10)
    .map((c) => ({
      id: c.id,
      title: c.title,
      href: `/collections/${c.handle}`,
    }))

  const fallbackCards: Card[] = [
    {
      id: "horizontal",
      title: "Horizontal scroll",
      href: "/collections",
      body: "Scroll down, content moves sideways — perfect for showcases.",
    },
    {
      id: "premium",
      title: "Premium cards",
      href: "/collections",
      body: "Soft shadows, subtle borders, and hover lift interactions.",
    },
    {
      id: "fast",
      title: "Fast by default",
      href: "/collections",
      body: "Transforms only, with will-change optimization.",
    },
    {
      id: "reduced",
      title: "Reduced motion",
      href: "/collections",
      body: "Falls back to a regular grid when motion is disabled.",
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white border-b border-ui-border-base"
    >
      <div className="content-container py-16 small:py-24">
        <motion.div
          initial={shouldReduceMotion ? undefined : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.4 }}
          variants={headerContainer}
          className="max-w-2xl"
        >
          <motion.p
            variants={headerItem}
            className="txt-small-plus text-ui-fg-subtle"
          >
            Horizontal scroll
          </motion.p>
          <motion.h2
            variants={headerItem}
            className="mt-4 text-3xl font-semibold tracking-tight text-ui-fg-base small:text-4xl"
          >
            Turn vertical scroll into a sideways story.
          </motion.h2>
          <motion.p
            variants={headerItem}
            className="mt-6 text-base text-ui-fg-subtle"
          >
            Scroll down to browse collections with a sideways motion pattern.
          </motion.p>
        </motion.div>
      </div>

      {shouldReduceMotion ? (
        <div className="content-container pb-16 small:pb-24">
          <div className="grid grid-cols-1 gap-4 small:grid-cols-4">
            {(cards.length > 0 ? cards : fallbackCards).slice(0, 4).map((card) => {
              const body = card.body ?? "Explore this curated collection."

              return (
                <LocalizedClientLink
                  key={card.id}
                  href={card.href}
                  className="rounded-rounded border border-ui-border-base bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-ui-border-strong hover:shadow-md will-change-transform"
                >
                  <p className="text-sm font-medium text-ui-fg-base">{card.title}</p>
                  <p className="mt-2 text-sm text-ui-fg-subtle">{body}</p>
                  <div className="mt-6 h-[100px] rounded-lg border border-ui-border-base bg-ui-bg-subtle" />
                </LocalizedClientLink>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="relative h-[130vh]">
          <div className="sticky top-24 overflow-hidden">
            <motion.div
              style={{ x: translateX }}
              className="flex gap-4 px-6 pb-16 small:px-12 will-change-transform"
            >
              {(cards.length > 0 ? cards : fallbackCards).map((card) => {
                const body = card.body ?? "Explore this curated collection."

                return (
                  <LocalizedClientLink
                    key={card.id}
                    href={card.href}
                    className="min-w-[280px] max-w-[280px] small:min-w-[340px] small:max-w-[340px] rounded-rounded border border-ui-border-base bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-ui-border-strong hover:shadow-md will-change-transform"
                  >
                    <p className="text-sm font-medium text-ui-fg-base">{card.title}</p>
                    <p className="mt-2 text-sm text-ui-fg-subtle">{body}</p>
                    <div className="mt-6 h-[120px] rounded-lg border border-ui-border-base bg-ui-bg-subtle" />
                  </LocalizedClientLink>
                )
              })}
              <div className="min-w-[80px]" />
            </motion.div>
          </div>
        </div>
      )}
    </section>
  )
}

export default HorizontalShowcase
