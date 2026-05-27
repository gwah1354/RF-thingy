import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import { birdHotspots, telecomTowers, riskZones } from '../data/mockData'
import { Activity, Radio, AlertTriangle } from 'lucide-react'

// Custom map style (CartoDB Dark Matter)
const MAP_TILES = "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
const MAP_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

function MapController({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

export default function InteractiveMap() {
  const [activeLayer, setActiveLayer] = useState('combined'); // 'birds', 'rf', 'combined'
  const center = [11.5, 79.5]; // Central Tamil Nadu approximate

  const renderBirdsLayer = () => {
    if (activeLayer === 'rf') return null;
    return birdHotspots.map(spot => (
      <CircleMarker
        key={`bird-${spot.id}`}
        center={[spot.lat, spot.lng]}
        radius={12}
        pathOptions={{ fillColor: '#34D399', color: '#34D399', weight: 2, fillOpacity: 0.6 }}
      >
        <Popup className="premium-popup">
          <div className="p-1">
            <h4 className="font-bold text-lg mb-1">{spot.name}</h4>
            <p className="text-sm text-secondaryText mb-2">Avian Hotspot</p>
            <div className="flex justify-between text-sm border-t border-white/10 pt-2 mt-2">
              <span>Species: <strong className="text-primaryText">{spot.speciesCount}</strong></span>
              <span>Density: <strong className="text-riskLow">{spot.density}</strong></span>
            </div>
          </div>
        </Popup>
      </CircleMarker>
    ));
  };

  const renderRFLayer = () => {
    if (activeLayer === 'birds') return null;
    return telecomTowers.map(tower => (
      <CircleMarker
        key={`rf-${tower.id}`}
        center={[tower.lat, tower.lng]}
        radius={tower.radius / 100} // Scaled for visual representation
        pathOptions={{ fillColor: '#60A5FA', color: '#60A5FA', weight: 1, fillOpacity: 0.3 }}
      >
        <Popup className="premium-popup">
          <div className="p-1">
            <h4 className="font-bold text-lg mb-1">{tower.type} Infrastructure</h4>
            <p className="text-sm text-secondaryText mb-2">Telecom Array</p>
            <div className="flex justify-between text-sm border-t border-white/10 pt-2 mt-2">
              <span>RF Density: <strong className="text-accentBlue">{tower.rfDensity}</strong></span>
            </div>
          </div>
        </Popup>
      </CircleMarker>
    ));
  };

  const renderRiskLayer = () => {
    if (activeLayer !== 'combined') return null;
    return riskZones.map(zone => {
      const color = zone.level === 'high' ? '#F87171' : zone.level === 'medium' ? '#FBBF24' : '#34D399';
      return (
        <CircleMarker
          key={`risk-${zone.id}`}
          center={[zone.lat, zone.lng]}
          radius={zone.radius / 80}
          pathOptions={{ fillColor: color, color: color, weight: 2, fillOpacity: 0.2, dashArray: "5, 5" }}
        >
          <Popup className="premium-popup">
            <div className="p-1">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle size={16} color={color} />
                <h4 className="font-bold text-lg">Ecological Risk Zone</h4>
              </div>
              <p className="text-sm text-secondaryText mb-3">Classification: <span style={{color}} className="capitalize">{zone.level} Risk</span></p>
              <div className="bg-surface p-3 rounded-lg border border-white/5 text-sm">
                <strong className="block mb-1 text-primaryText">Recommendation:</strong>
                <span className="text-secondaryText leading-tight">{zone.recommendation}</span>
              </div>
            </div>
          </Popup>
        </CircleMarker>
      )
    });
  };

  return (
    <section id="interactive-map" className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-3 tracking-tight"
            >
              Interactive Analysis
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-secondaryText text-lg font-light"
            >
              Tamil Nadu Region • Multi-Layer Spatial Data
            </motion.p>
          </div>

          {/* Segmented Control */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex p-1 bg-surface border border-white/5 rounded-2xl"
          >
            {[
              { id: 'birds', label: 'Avian Activity', icon: Activity },
              { id: 'rf', label: 'RF Density', icon: Radio },
              { id: 'combined', label: 'Combined Risk', icon: AlertTriangle }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveLayer(tab.id)}
                className={`relative px-4 py-2 text-sm font-medium rounded-xl flex items-center gap-2 transition-colors z-10 ${
                  activeLayer === tab.id ? 'text-background' : 'text-secondaryText hover:text-primaryText'
                }`}
              >
                {activeLayer === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primaryText rounded-xl z-[-1]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <tab.icon size={16} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-[600px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative bg-surface"
        >
          {/* Subtle gradient overlay to blend map edges into the dark theme */}
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(5,5,5,1)] z-[400]" />
          
          <MapContainer 
            center={center} 
            zoom={7} 
            scrollWheelZoom={false}
            className="h-full w-full z-0"
            zoomControl={false}
          >
            <TileLayer
              attribution={MAP_ATTRIBUTION}
              url={MAP_TILES}
            />
            {renderBirdsLayer()}
            {renderRFLayer()}
            {renderRiskLayer()}
          </MapContainer>
        </motion.div>
      </div>
    </section>
  )
}
