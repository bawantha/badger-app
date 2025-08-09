"use client"

import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import { Target, Sword, MapPin, Crosshair } from 'lucide-react'
import 'mapbox-gl/dist/mapbox-gl.css'

// You'll need to add your Mapbox token to your .env.local
const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN || 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw'

// Mock mission data with geographic coordinates
const MOCK_MISSION_MARKERS = [
  {
    id: '1',
    title: 'Mountain Reconnaissance',
    type: 'MISSION',
    coordinates: [-122.4194, 37.7749], // San Francisco
    difficulty: 'HARD',
    points: 200,
    participants: 15
  },
  {
    id: '2', 
    title: 'Urban Surveillance',
    type: 'MISSION',
    coordinates: [-74.0060, 40.7128], // New York
    difficulty: 'MEDIUM',
    points: 150,
    participants: 23
  },
  {
    id: '3',
    title: 'Desert Training',
    type: 'MISSION', 
    coordinates: [-115.1398, 36.1699], // Las Vegas
    difficulty: 'EXPERT',
    points: 300,
    participants: 8
  },
  {
    id: '4',
    title: 'Alpha vs Delta Battle',
    type: 'BATTLE',
    coordinates: [-87.6298, 41.8781], // Chicago
    difficulty: 'LIVE',
    points: 500,
    participants: 234
  },
  {
    id: '5',
    title: 'Coastal Operation',
    type: 'MISSION',
    coordinates: [-118.2437, 34.0522], // Los Angeles
    difficulty: 'EASY',
    points: 100,
    participants: 45
  },
  {
    id: '6',
    title: 'Tech Warfare Battle',
    type: 'BATTLE',
    coordinates: [-71.0589, 42.3601], // Boston
    difficulty: 'LIVE', 
    points: 400,
    participants: 156
  }
]

export function TacticalMap() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)
  const [lng] = useState(-95.7129)
  const [lat] = useState(37.0902)
  const [zoom] = useState(4)
  const [selectedMission, setSelectedMission] = useState<any>(null)

  useEffect(() => {
    if (map.current) return // Initialize map only once

    if (!mapContainer.current) return

    // Set Mapbox access token
    mapboxgl.accessToken = MAPBOX_TOKEN

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11', // Dark theme for tactical feel
      center: [lng, lat],
      zoom: zoom,
      pitch: 0,
      bearing: 0
    })

    // Disable map rotation using right click + drag
    map.current.dragRotate.disable()
    map.current.touchZoomRotate.disableRotation()

    // Add tactical styling once the map loads
    map.current.on('load', () => {
      if (!map.current) return

      // Add custom tactical styling
      map.current.setPaintProperty('background', 'background-color', '#0a0a0a')
      
      // Add mission markers
      MOCK_MISSION_MARKERS.forEach((mission) => {
        const markerElement = createTacticalMarker(mission)
        
        const marker = new mapboxgl.Marker({
          element: markerElement,
          anchor: 'center'
        })
          .setLngLat(mission.coordinates as [number, number])
          .addTo(map.current!)

        // Add click event to marker
        markerElement.addEventListener('click', () => {
          setSelectedMission(mission)
          
          // Create popup with tactical styling
          const popup = new mapboxgl.Popup({
            closeButton: false,
            closeOnClick: true,
            className: 'tactical-popup'
          })
            .setLngLat(mission.coordinates as [number, number])
            .setHTML(`
              <div class="tactical-popup-content">
                <div class="font-bold text-green-400 mb-2">${mission.title}</div>
                <div class="text-sm space-y-1">
                  <div class="flex justify-between">
                    <span class="text-green-300/80">Type:</span>
                    <span class="font-medium ${mission.type === 'BATTLE' ? 'text-red-400' : 'text-green-400'}">${mission.type}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-green-300/80">Difficulty:</span>
                    <span class="font-medium ${getDifficultyColor(mission.difficulty)}">${mission.difficulty}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-green-300/80">Points:</span>
                    <span class="font-medium text-orange-400">${mission.points}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-green-300/80">Participants:</span>
                    <span class="font-medium">${mission.participants}</span>
                  </div>
                </div>
                <button class="w-full mt-3 py-2 bg-green-400 text-black font-bold hover:bg-green-300 transition-colors">
                  ${mission.type === 'BATTLE' ? 'JOIN BATTLE' : 'ACCEPT MISSION'}
                </button>
              </div>
            `)
            .addTo(map.current!)
        })
      })

      // Add tactical grid overlay
      addTacticalGridOverlay()
    })

    // Cleanup function
    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [lng, lat, zoom])

  const createTacticalMarker = (mission: any) => {
    const el = document.createElement('div')
    el.className = 'tactical-marker'
    
    const iconColor = mission.type === 'BATTLE' ? 'text-red-400' : 'text-green-400'
    const pulseClass = mission.difficulty === 'LIVE' ? 'animate-pulse' : ''
    
    el.innerHTML = `
      <div class="relative cursor-pointer group">
        <div class="w-8 h-8 rounded-full border-2 border-current ${iconColor} bg-black/80 backdrop-blur-sm flex items-center justify-center ${pulseClass} transition-transform group-hover:scale-110">
          ${mission.type === 'BATTLE' 
            ? '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6.92 5H5l6 13 6-13h-1.92L12 16.28 8.92 5Z"/></svg>'
            : '<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 1l3.09 6.26L22 9l-5.91 3.74L18 22l-6-4-6 4 1.91-9.26L2 9l6.91-1.74L12 1Z"/></svg>'
          }
        </div>
        <div class="absolute -top-1 -right-1 w-3 h-3 rounded-full ${mission.difficulty === 'LIVE' ? 'bg-red-500' : mission.difficulty === 'EXPERT' ? 'bg-orange-500' : 'bg-green-500'} ${pulseClass}"></div>
        <div class="absolute top-10 left-1/2 transform -translate-x-1/2 bg-black/90 border border-green-400/50 px-2 py-1 rounded text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          ${mission.title}
        </div>
      </div>
    `
    
    return el
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'EASY': return 'text-green-400'
      case 'MEDIUM': return 'text-yellow-400'
      case 'HARD': return 'text-orange-400'
      case 'EXPERT': return 'text-red-400'
      case 'LIVE': return 'text-red-500'
      default: return 'text-green-400'
    }
  }

  const addTacticalGridOverlay = () => {
    if (!map.current) return

    // Add a subtle grid overlay for tactical feel
    map.current.addSource('tactical-grid', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: []
      }
    })
  }

  return (
    <>
      <div ref={mapContainer} className="h-full w-full relative" />
      
      {/* Map controls */}
      <div className="absolute top-20 right-4 z-10 space-y-2">
        <button
          onClick={() => map.current?.zoomIn()}
          className="w-10 h-10 hud-border bg-black/90 backdrop-blur-sm flex items-center justify-center text-green-400 hover:bg-green-400/10 transition-colors"
        >
          +
        </button>
        <button
          onClick={() => map.current?.zoomOut()}
          className="w-10 h-10 hud-border bg-black/90 backdrop-blur-sm flex items-center justify-center text-green-400 hover:bg-green-400/10 transition-colors"
        >
          -
        </button>
        <button
          onClick={() => map.current?.flyTo({ center: [lng, lat], zoom: zoom })}
          className="w-10 h-10 hud-border bg-black/90 backdrop-blur-sm flex items-center justify-center text-green-400 hover:bg-green-400/10 transition-colors"
        >
          <Crosshair className="w-5 h-5" />
        </button>
      </div>

      {/* Custom CSS for tactical styling */}
      <style jsx global>{`
        .tactical-popup .mapboxgl-popup-content {
          background: rgba(0, 0, 0, 0.95) !important;
          border: 1px solid rgba(0, 255, 65, 0.5) !important;
          border-radius: 0 !important;
          color: #00ff41 !important;
          font-family: 'IBM Plex Mono', monospace !important;
          box-shadow: 0 0 20px rgba(0, 255, 65, 0.3) !important;
        }
        
        .tactical-popup .mapboxgl-popup-tip {
          border-top-color: rgba(0, 0, 0, 0.95) !important;
          border-left-color: transparent !important;
          border-right-color: transparent !important;
        }
        
        .tactical-popup-content {
          padding: 12px;
          min-width: 200px;
        }

        .mapboxgl-canvas {
          outline: none !important;
        }
        
        .tactical-marker {
          filter: drop-shadow(0 0 6px rgba(0, 255, 65, 0.6));
        }
      `}</style>
    </>
  )
}