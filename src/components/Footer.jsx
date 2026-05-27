import React from 'react'

export default function Footer() {
  return (
    <footer className="py-12 bg-background border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl flex flex-col items-center justify-center text-center">
        <h2 className="text-xl font-bold tracking-tight text-primaryText mb-2">Avian RF Risk Mapper</h2>
        <p className="text-sm text-secondaryText font-light mb-8">
          Environmental Intelligence Platform for Migratory Avian Species
        </p>
        
        <div className="flex items-center gap-2 text-xs text-secondaryText/60">
          <span>&copy; {new Date().getFullYear()}</span>
          <span className="w-1 h-1 rounded-full bg-secondaryText/30" />
          <span>Academic Prototype</span>
        </div>
      </div>
    </footer>
  )
}
