"use client"

import { motion, useReducedMotion } from "framer-motion"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type Card = {
  id: string
  title: string
  href: string
  body: string
}

const StickyNarrative = ({
  collections,
}: {
  collections: HttpTypes.StoreCollection[]
}) => {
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

  const highlightCards: Card[] = (collections || [])
    .filter((c) => !!c.handle)
    .slice(0, 6)
    .map((c) => ({
      id: c.id,
      title: c.title,
      href: `/collections/${c.handle}`,
      body: "Explore curated products, styled for a premium browsing experience.",
    }))

  const fallbackCards: Card[] = [
    {
      id: "new",
      title: "New arrivals",
      href: "/store",
      body: "Fresh picks with clean motion and crisp hierarchy.",
    },
    {
      id: "collections",
      title: "Collections",
      href: "/collections",
      body: "Shop by story: curated groups with a corporate feel.",
    },
    {
      id: "categories",
      title: "Categories",
      href: "/categories",
      body: "Browse by taxonomy with breathable spacing and clarity.",
    },
    {
      id: "store",
      title: "All products",
      href: "/store",
      body: "A fast product grid with subtle interactions.",
    },
  ]

  const cardsToRender = highlightCards.length > 0 ? highlightCards : fallbackCards

  return (
    <section className="w-full bg-ui-bg-subtle border-y border-ui-border-base">
      <div className="content-container py-16 small:py-24">
        <motion.div
          initial={shouldReduceMotion ? undefined : "hidden"}
          whileInView={shouldReduceMotion ? undefined : "visible"}
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="grid grid-cols-1 gap-10 small:grid-cols-12"
        >
          <motion.div variants={item} className="small:col-span-5">
            <div className="small:sticky small:top-24">
              <p className="txt-small-plus text-ui-fg-subtle">Sticky section</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ui-fg-base small:text-4xl">
                A narrative that stays while content flows.
              </h2>
              <p className="mt-6 text-base text-ui-fg-subtle">
                This pattern works well for corporate storytelling: the left column anchors the message, while the right column scrolls through supporting points.
              </p>
            </div>
          </motion.div>

          <div className="small:col-span-7">
            <div className="grid grid-cols-1 gap-4">
              {cardsToRender.map((c) => (
                <motion.div key={c.id} variants={item}>
                  <LocalizedClientLink
                    href={c.href}
                    className="block rounded-rounded border border-ui-border-base bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-ui-border-strong hover:shadow-md will-change-transform"
                  >
                    <p className="text-sm font-medium text-ui-fg-base">{c.title}</p>
                    <p className="mt-2 text-sm text-ui-fg-subtle">{c.body}</p>
                    <div className="mt-6 h-[88px] rounded-lg border border-ui-border-base bg-ui-bg-subtle" />
                  </LocalizedClientLink>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default StickyNarrative
