import React from 'react'
import { motion } from 'framer-motion'
import { Database, Cpu, Layers, Activity, CheckCircle2 } from 'lucide-react'

const steps = [
  { title: "Data Collection", desc: "Aggregating telecom tower coordinates and avian migration paths.", icon: Database },
  { title: "GIS Processing", desc: "Standardizing spatial data using advanced geospatial tools.", icon: Cpu },
  { title: "Spatial Layering", desc: "Overlapping RF heatmaps with ecological habitat zones.", icon: Layers },
  { title: "Risk Analysis", desc: "Calculating interference potential based on proximity and density.", icon: Activity },
  { title: "Assessment", desc: "Generating ecological risk classifications for policy action.", icon: CheckCircle2 },
];

export default function Workflow() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-7xl overflow-hidden">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 tracking-tight"
          >
            Methodology
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-secondaryText text-lg md:text-xl max-w-2xl mx-auto font-light"
          >
            A systematic approach to uncovering invisible ecological threats.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[1px] bg-white/10 -translate-y-1/2 z-0" />
          
          <div className="flex flex-col md:flex-row justify-between relative z-10 gap-8 md:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center flex-1 text-center group cursor-default"
              >
                <div className="w-16 h-16 rounded-2xl bg-surface border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-surfaceHover group-hover:border-white/20 transition-all duration-500 shadow-xl relative">
                  <step.icon className="w-7 h-7 text-primaryText" strokeWidth={1.5} />
                  {/* Subtle glow behind icon */}
                  <div className="absolute inset-0 bg-primaryText/5 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h4 className="text-lg font-semibold mb-2 text-primaryText tracking-tight">{step.title}</h4>
                <p className="text-sm text-secondaryText font-light px-2 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
