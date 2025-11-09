'use client'

import { useState } from 'react'
import { Search, User, ChevronDown } from 'lucide-react'

interface NavigationProps {
  currentTab: string
  setCurrentTab: (tab: string) => void
}

export default function Navigation({ currentTab, setCurrentTab }: NavigationProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  const mainNavItems = [
    { id: 'problems', label: 'Problems' },
    { id: 'contests', label: 'Contests' },
    { id: 'practice', label: 'Practice' },
    { id: 'leaderboard', label: 'Leaderboard' },
  ]

  const subNavItems = [
    { id: 'home', label: 'Home' },
    { id: 'problems', label: 'Problems' },
    { id: 'code-editor', label: 'Code Editor' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'contests', label: 'Contests' },
  ]

  return (
    <div className="bg-white shadow-sm border-b">
      {/* Main Navigation */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold text-gray-900">
              &lt; &gt; CodeArena
            </div>
          </div>

          {/* Main Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {mainNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`text-sm font-medium transition-colors ${
                  currentTab === item.id
                    ? 'text-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Search and User Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Bar */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search problems..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent w-64"
              />
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                <User className="h-5 w-5" />
                <span>Profile</span>
                <ChevronDown className="h-4 w-4" />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    My Profile
                  </a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Settings
                  </a>
                  <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    Sign Out
                  </a>
                </div>
              )}
            </div>

            {/* Sign In Button */}
            <button className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
              Sign In
            </button>
          </div>
        </div>
      </div>

      {/* Sub Navigation */}
      <div className="border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-8">
            {subNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`py-3 px-1 text-sm font-medium border-b-2 transition-colors ${
                  currentTab === item.id
                    ? 'border-gray-900 text-gray-900'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
