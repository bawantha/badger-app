"use client"

import { useState } from "react"
import { Filter, Calendar, MapPin, Trophy } from "lucide-react"

const TIME_PERIODS = [
  { value: 'ALL_TIME', label: 'All Time' },
  { value: 'THIS_YEAR', label: 'This Year' },
  { value: 'THIS_MONTH', label: 'This Month' },
  { value: 'THIS_WEEK', label: 'This Week' },
  { value: 'TODAY', label: 'Today' }
]

const CATEGORIES = [
  { value: 'OVERALL', label: 'Overall Points' },
  { value: 'MISSIONS', label: 'Mission Count' },
  { value: 'BATTLES', label: 'Battle Wins' },
  { value: 'STREAKS', label: 'Current Streak' }
]

const REGIONS = [
  { value: 'GLOBAL', label: 'Global' },
  { value: 'NORTH_AMERICA', label: 'North America' },
  { value: 'EUROPE', label: 'Europe' },
  { value: 'ASIA_PACIFIC', label: 'Asia Pacific' },
  { value: 'SOUTH_AMERICA', label: 'South America' }
]

const ORGANIZATIONS = [
  { value: 'ALL', label: 'All Organizations' },
  { value: 'MILITARY', label: 'Military' },
  { value: 'VETERANS', label: 'Veterans' },
  { value: 'SPORTS', label: 'Sports Organizations' },
  { value: 'NONPROFITS', label: 'Non-Profits' },
  { value: 'SCHOOLS', label: 'Educational' }
]

export function LeaderboardFilters() {
  const [selectedPeriod, setSelectedPeriod] = useState('ALL_TIME')
  const [selectedCategory, setSelectedCategory] = useState('OVERALL')
  const [selectedRegion, setSelectedRegion] = useState('GLOBAL')
  const [selectedOrganization, setSelectedOrganization] = useState('ALL')
  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="hud-border bg-black/50 backdrop-blur-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold status-active flex items-center">
          <Trophy className="w-5 h-5 mr-2" />
          RANKING FILTERS
        </h2>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 px-4 py-2 border border-green-400/50 hover:bg-green-400/10 text-sm transition-colors"
        >
          <Filter className="w-4 h-4" />
          <span>{showFilters ? 'HIDE FILTERS' : 'SHOW FILTERS'}</span>
        </button>
      </div>

      {/* Quick Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-4">
        {TIME_PERIODS.map((period) => (
          <button
            key={period.value}
            onClick={() => setSelectedPeriod(period.value)}
            className={`px-3 py-1 text-sm border transition-colors ${
              selectedPeriod === period.value
                ? 'border-green-400 bg-green-400/20 text-green-400'
                : 'border-green-400/30 hover:border-green-400/50 text-green-300/80'
            }`}
          >
            {period.label}
          </button>
        ))}
      </div>

      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="flex items-center space-x-2 text-sm font-bold status-active mb-3">
              <Trophy className="w-4 h-4" />
              <span>CATEGORY</span>
            </label>
            <div className="space-y-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`w-full text-left px-3 py-2 text-sm border transition-colors ${
                    selectedCategory === category.value
                      ? 'border-green-400 bg-green-400/10 text-green-400'
                      : 'border-green-400/20 hover:border-green-400/50 text-green-300/80'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex items-center space-x-2 text-sm font-bold status-active mb-3">
              <MapPin className="w-4 h-4" />
              <span>REGION</span>
            </label>
            <div className="space-y-2">
              {REGIONS.map((region) => (
                <button
                  key={region.value}
                  onClick={() => setSelectedRegion(region.value)}
                  className={`w-full text-left px-3 py-2 text-sm border transition-colors ${
                    selectedRegion === region.value
                      ? 'border-green-400 bg-green-400/10 text-green-400'
                      : 'border-green-400/20 hover:border-green-400/50 text-green-300/80'
                  }`}
                >
                  {region.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="flex items-center space-x-2 text-sm font-bold status-active mb-3">
              <Filter className="w-4 h-4" />
              <span>ORGANIZATION</span>
            </label>
            <div className="space-y-2">
              {ORGANIZATIONS.map((org) => (
                <button
                  key={org.value}
                  onClick={() => setSelectedOrganization(org.value)}
                  className={`w-full text-left px-3 py-2 text-sm border transition-colors ${
                    selectedOrganization === org.value
                      ? 'border-green-400 bg-green-400/10 text-green-400'
                      : 'border-green-400/20 hover:border-green-400/50 text-green-300/80'
                  }`}
                >
                  {org.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-green-400/20">
        <div className="text-sm text-green-300/60">
          Current filters: {selectedPeriod.replace('_', ' ').toLowerCase()} • {selectedCategory.toLowerCase()} • {selectedRegion.toLowerCase()} • {selectedOrganization === 'ALL' ? 'all organizations' : selectedOrganization.toLowerCase()}
        </div>
      </div>
    </div>
  )
}