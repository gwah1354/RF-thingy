import React from 'react'
import { motion } from 'framer-motion'
import { TreePine, Building2, Binoculars, Megaphone } from 'lucide-react'

const panels = [
  {
    title: "Sustainable Telecom Placement",
    desc: "Mandate environmental impact assessments for macro-cell deployments near known migratory corridors.",
    icon: TreePine,
    color: "from-emerald-500/10 to-transparent"
  },
  {
    title: "Wildlife-Sensitive Urban Planning",
    desc: "Incorporate 'RF dark zones' in city planning to provide safe navigation havens for avian species.",
    icon: Building2,
    color: "from-blue-500/10 to-transparent"
  },
  {
    title: "Ecological Monitoring",
    desc: "Establish continuous tracking of both RF density and bird populations to identify emerging correlations.",
    icon: Binoculars,
    color: "from-purple-500/10 to-transparent"
  },
  {
    title: "Environmental Awareness",
    desc: "Educate policy makers on the invisible impacts of technological proliferation on biodiversity.",
    icon: Megaphone,
    color: "from-orange-500/10 to-transparent"
  }
];

export default function Recommendations() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 tracking-tight"
          >
            Strategic Interventions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-secondaryText text-lg md:text-xl max-w-2xl mx-auto font-light"
          >
            Actionable guidelines to mitigate ecological risks.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {panels.map((panel, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`relative overflow-hidden rounded-3xl bg-surface border border-white/5 p-8 group hover:border-white/10 transition-all duration-300`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${panel.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10 flex items-start gap-6">
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-background border border-white/5 flex items-center justify-center">
                  <panel.icon className="w-6 h-6 text-primaryText" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-primaryText tracking-tight">{panel.title}</h3>
                  <p className="text-secondaryText font-light leading-relaxed">{panel.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
