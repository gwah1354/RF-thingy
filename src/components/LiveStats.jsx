import React from 'react'
import { motion } from 'framer-motion'

const stats = [
  { value: "24", label: "Migratory Zones", suffix: "" },
  { value: "12.5", label: "Towers Mapped", suffix: "k" },
  { value: "8", label: "High Risk Regions", suffix: "" },
  { value: "15", label: "Wetland Ecosystems", suffix: "" }
];

export default function LiveStats() {
  return (
    <section className="py-24 bg-surface/30 border-y border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <div className="flex items-baseline justify-center mb-2">
                <span className="text-5xl md:text-7xl font-bold tracking-tighter text-primaryText">
                  {stat.value}
                </span>
                <span className="text-2xl md:text-3xl font-medium text-accentTeal ml-1">
                  {stat.suffix}
                </span>
              </div>
              <p className="text-secondaryText text-sm md:text-base font-medium tracking-wide uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
