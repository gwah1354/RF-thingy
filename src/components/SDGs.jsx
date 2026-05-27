import React from 'react'
import { motion } from 'framer-motion'

const sdgs = [
  {
    number: "9",
    title: "Industry, Innovation and Infrastructure",
    desc: "Promoting sustainable telecom infrastructure that minimizes ecological interference."
  },
  {
    number: "11",
    title: "Sustainable Cities and Communities",
    desc: "Integrating urban expansion with environmental consciousness and wildlife preservation."
  },
  {
    number: "15",
    title: "Life on Land",
    desc: "Protecting natural habitats and migratory pathways from invisible technological pollution."
  }
];

export default function SDGs() {
  return (
    <section className="py-24 bg-surface/30 border-y border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-3 tracking-tight"
            >
              Global Alignment
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-secondaryText text-lg font-light max-w-xl"
            >
              Advancing UN Sustainable Development Goals through ecological intelligence.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sdgs.map((sdg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-3xl p-8 bg-surface border border-white/5 overflow-hidden hover:bg-surfaceHover transition-colors duration-500"
            >
              {/* Subtle accent line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-white/5 group-hover:bg-accentTeal/50 transition-colors duration-500" />
              
              <div className="text-7xl font-bold text-white/5 mb-6 group-hover:text-white/10 transition-colors duration-500 tracking-tighter">
                {sdg.number}
              </div>
              <h3 className="text-xl font-semibold mb-4 text-primaryText leading-tight">{sdg.title}</h3>
              <p className="text-secondaryText font-light leading-relaxed">{sdg.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
