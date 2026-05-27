export const birdHotspots = [
  { id: 1, name: "Point Calimere", lat: 10.2974, lng: 79.8517, speciesCount: 250, density: "High", risk: "Low" },
  { id: 2, name: "Vedanthangal", lat: 12.5444, lng: 79.8550, speciesCount: 115, density: "Medium", risk: "Medium" },
  { id: 3, name: "Pallikaranai", lat: 12.9366, lng: 80.2089, speciesCount: 100, density: "Medium", risk: "High" },
  { id: 4, name: "Pulicat Lake", lat: 13.4333, lng: 80.2667, speciesCount: 160, density: "High", risk: "Medium" },
  { id: 5, name: "Koonthankulam", lat: 8.5833, lng: 77.7500, speciesCount: 130, density: "High", risk: "Low" },
];

export const telecomTowers = [
  { id: 1, lat: 12.9500, lng: 80.2000, type: "5G", radius: 2000, rfDensity: "Very High" },
  { id: 2, lat: 12.9200, lng: 80.2200, type: "4G", radius: 1500, rfDensity: "High" },
  { id: 3, lat: 13.4000, lng: 80.2500, type: "4G", radius: 1200, rfDensity: "Medium" },
  { id: 4, lat: 12.5600, lng: 79.8700, type: "5G", radius: 2500, rfDensity: "High" },
  { id: 5, lat: 10.3200, lng: 79.8200, type: "4G", radius: 1000, rfDensity: "Low" },
];

export const riskZones = [
  { id: 1, lat: 12.9366, lng: 80.2089, radius: 4000, level: "high", recommendation: "Urgent RF mitigation required" },
  { id: 2, lat: 12.5444, lng: 79.8550, radius: 3500, level: "medium", recommendation: "Monitor seasonal RF levels" },
  { id: 3, lat: 13.4333, lng: 80.2667, radius: 5000, level: "medium", recommendation: "Restrict new macro-cell deployments" },
  { id: 4, lat: 10.2974, lng: 79.8517, radius: 3000, level: "low", recommendation: "Safe zone, maintain current levels" },
];
