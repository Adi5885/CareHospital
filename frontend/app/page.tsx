'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import ProblemSet from '@/components/ProblemSet'
import HeroSection from '@/components/HeroSection'

export default function Home() {
  const [currentTab, setCurrentTab] = useState('problems')

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentTab={currentTab} setCurrentTab={setCurrentTab} />
      
      {currentTab === 'home' && <HeroSection />}
      {currentTab === 'problems' && <ProblemSet />}
      {currentTab === 'contests' && (
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Contests</h1>
          <p className="text-gray-600">Contest system coming soon...</p>
        </div>
      )}
      {currentTab === 'practice' && (
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Practice</h1>
          <p className="text-gray-600">Practice mode coming soon...</p>
        </div>
      )}
      {currentTab === 'leaderboard' && (
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Leaderboard</h1>
          <p className="text-gray-600">Leaderboard coming soon...</p>
        </div>
      )}
    </div>
  )
}
