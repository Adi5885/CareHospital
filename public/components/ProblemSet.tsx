'use client'

import { useState } from 'react'
import { Search, Filter, BarChart3, CheckCircle, Circle } from 'lucide-react'
import { motion } from 'framer-motion'
import CodeEditor from './CodeEditor'

interface Problem {
  id: number
  title: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  category: string
  description: string
  successRate: number
  isCompleted: boolean
}

const mockProblems: Problem[] = [
  {
    id: 1,
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Array',
    description: 'Given an array of integers, return indices of the two numbers such that they add up to a specific target.',
    successRate: 45.2,
    isCompleted: true
  },
  {
    id: 2,
    title: 'Binary Tree Inorder Traversal',
    difficulty: 'Medium',
    category: 'Tree',
    description: 'Given the root of a binary tree, return the inorder traversal of its nodes\' values.',
    successRate: 67.8,
    isCompleted: false
  },
  {
    id: 3,
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    category: 'Stack',
    description: 'Given a string containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid.',
    successRate: 38.9,
    isCompleted: false
  },
  {
    id: 4,
    title: 'Merge Two Sorted Lists',
    difficulty: 'Easy',
    category: 'Linked List',
    description: 'Merge two sorted linked lists and return it as a new sorted list.',
    successRate: 52.1,
    isCompleted: true
  },
  {
    id: 5,
    title: 'Maximum Subarray',
    difficulty: 'Medium',
    category: 'Array',
    description: 'Find the contiguous subarray within an array which has the largest sum.',
    successRate: 41.7,
    isCompleted: false
  },
  {
    id: 6,
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    category: 'Dynamic Programming',
    description: 'You are climbing a stair case. It takes n steps to reach to the top. Each time you can either climb 1 or 2 steps.',
    successRate: 48.3,
    isCompleted: false
  }
]

export default function ProblemSet() {
  const [searchQuery, setSearchQuery] = useState('')
  const [difficultyFilter, setDifficultyFilter] = useState('All Difficulties')
  const [categoryFilter, setCategoryFilter] = useState('All Categories')
  const [problems] = useState<Problem[]>(mockProblems)
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null)

  const difficulties = ['All Difficulties', 'Easy', 'Medium', 'Hard']
  const categories = ['All Categories', 'Array', 'String', 'Tree', 'Stack', 'Linked List', 'Dynamic Programming', 'Graph', 'Hash Table']

  const filteredProblems = problems.filter(problem => {
    const matchesSearch = problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         problem.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDifficulty = difficultyFilter === 'All Difficulties' || problem.difficulty === difficultyFilter
    const matchesCategory = categoryFilter === 'All Categories' || problem.category === categoryFilter
    
    return matchesSearch && matchesDifficulty && matchesCategory
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-success-100 text-success-700'
      case 'Medium': return 'bg-warning-100 text-warning-700'
      case 'Hard': return 'bg-danger-100 text-danger-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Problem Set</h1>
        <p className="text-gray-600">Solve coding problems to improve your algorithmic thinking</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search problems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full"
            />
          </div>

          {/* Difficulty Filter */}
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {difficulties.map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {difficulty}
              </option>
            ))}
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          {/* More Filters Button */}
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="h-4 w-4" />
            <span>More Filters</span>
          </button>
        </div>
      </div>

      {/* Problem List */}
      <div className="space-y-4">
        {filteredProblems.map((problem, index) => (
          <motion.div
            key={problem.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                {/* Status Icon */}
                <div className="mt-1">
                  {problem.isCompleted ? (
                    <CheckCircle className="h-5 w-5 text-success-500" />
                  ) : (
                    <Circle className="h-5 w-5 text-gray-300" />
                  )}
                </div>

                {/* Problem Info */}
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {problem.id}. {problem.title}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
                      {problem.difficulty}
                    </span>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      {problem.category}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-3">{problem.description}</p>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <BarChart3 className="h-4 w-4" />
                      <span>{problem.successRate}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Solve Button */}
              <button 
                onClick={() => setSelectedProblem(problem)}
                className="bg-primary-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
              >
                Solve
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredProblems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search className="h-12 w-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No problems found</h3>
          <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
        </div>
      )}

      {/* Code Editor Modal */}
      {selectedProblem && (
        <CodeEditor
          problemId={selectedProblem.id}
          problemTitle={selectedProblem.title}
          onClose={() => setSelectedProblem(null)}
        />
      )}
    </div>
  )
}
