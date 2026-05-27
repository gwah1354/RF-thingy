import React from 'react'
import Hero from './components/Hero'
import Overview from './components/Overview'
import InteractiveMap from './components/InteractiveMap'
import LiveStats from './components/LiveStats'
import Workflow from './components/Workflow'
import SDGs from './components/SDGs'
import Recommendations from './components/Recommendations'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Overview />
      <InteractiveMap />
      <LiveStats />
      <Workflow />
      <SDGs />
      <Recommendations />
      <Footer />
    </div>
  )
}

export default App
