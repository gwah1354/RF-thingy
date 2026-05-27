import React from 'react'
import { motion } from 'framer-motion'
import { Compass, RadioTower, Map as MapIcon, AlertTriangle } from 'lucide-react'

const cards = [
  {
    title: "Magnetoreception",
    description: "Migratory birds navigate using Earth's magnetic field, an evolutionary compass vital for global migration.",
    icon: Compass,
    delay: 0.1
  },
  {
    title: "Electromagnetic Pollution",
    description: "Proliferation of telecom infrastructure creates dense RF interference, disrupting natural navigation systems.",
    icon: RadioTower,
    delay: 0.2
  },
  {
    title: "GIS Mapping",
    description: "Spatial analysis combining ecological data with telecom arrays to visualize environmental impact.",
    icon: MapIcon,
    delay: 0.3
  },
  {
    title: "Ecological Risk Zones",
    description: "Identifying critical overlap areas to inform sustainable infrastructure and protect avian populations.",
    icon: AlertTriangle,
    delay: 0.4
  }
];

export default function Overview() {
  return (
    <section className="py-24 bg-background relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl md:text-5xl font-bold mb-4 tracking-tight"
          >
            The Core Concept
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-secondaryText text-lg md:text-xl max-w-2xl mx-auto font-light"
          >
            Understanding the invisible intersection between modern infrastructure and ancient natural systems.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: card.delay, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel glass-panel-hover rounded-3xl p-8 flex flex-col justify-between min-h-[280px]"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-surface border border-white/5 flex items-center justify-center mb-6">
                  <card.icon className="w-6 h-6 text-primaryText" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-semibold mb-3 tracking-tight">{card.title}</h3>
                <p className="text-secondaryText leading-relaxed font-light">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
