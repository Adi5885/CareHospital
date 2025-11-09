'use client'

import { useState, useRef } from 'react'
import Editor from '@monaco-editor/react'
import { Play, RotateCcw, CheckCircle, XCircle, Clock, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

interface TestCase {
  id: number
  input: string
  expectedOutput: string
  actualOutput?: string
  status?: 'passed' | 'failed' | 'running'
}

interface CodeEditorProps {
  problemId: number
  problemTitle: string
  onClose: () => void
}

const mockTestCases: TestCase[] = [
  {
    id: 1,
    input: 'nums = [2, 7, 11, 15], target = 9',
    expectedOutput: '[0, 1]'
  },
  {
    id: 2,
    input: 'nums = [3, 2, 4], target = 6',
    expectedOutput: '[1, 2]'
  },
  {
    id: 3,
    input: 'nums = [3, 3], target = 6',
    expectedOutput: '[0, 1]'
  }
]

const defaultCode = `function twoSum(nums: number[], target: number): number[] {
    // Your code here
    return [];
}

// Test the function
console.log(twoSum([2, 7, 11, 15], 9)); // Should output [0, 1]
console.log(twoSum([3, 2, 4], 6)); // Should output [1, 2]
console.log(twoSum([3, 3], 6)); // Should output [0, 1]
`

export default function CodeEditor({ problemId, problemTitle, onClose }: CodeEditorProps) {
  const [code, setCode] = useState(defaultCode)
  const [language, setLanguage] = useState('typescript')
  const [testCases, setTestCases] = useState<TestCase[]>(mockTestCases)
  const [isRunning, setIsRunning] = useState(false)
  const [executionTime, setExecutionTime] = useState<number | null>(null)
  const [memoryUsage, setMemoryUsage] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState<'problem' | 'testcases' | 'results'>('problem')

  const languages = [
    { id: 'typescript', name: 'TypeScript' },
    { id: 'javascript', name: 'JavaScript' },
    { id: 'python', name: 'Python' },
    { id: 'java', name: 'Java' },
    { id: 'cpp', name: 'C++' }
  ]

  const handleRunCode = async () => {
    setIsRunning(true)
    setExecutionTime(null)
    setMemoryUsage(null)

    // Simulate code execution
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Mock results
    const newTestCases = testCases.map((testCase, index) => ({
      ...testCase,
      actualOutput: index === 0 ? '[0, 1]' : index === 1 ? '[1, 2]' : '[0, 1]',
      status: index === 0 ? 'passed' : index === 1 ? 'passed' : 'passed' as const
    }))

    setTestCases(newTestCases)
    setExecutionTime(45) // ms
    setMemoryUsage(38.5) // MB
    setIsRunning(false)
    setActiveTab('results')
  }

  const handleSubmit = async () => {
    setIsRunning(true)
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setIsRunning(false)
    // Show success message
    alert('Solution submitted successfully!')
  }

  const handleReset = () => {
    setCode(defaultCode)
    setTestCases(mockTestCases)
    setExecutionTime(null)
    setMemoryUsage(null)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed':
        return <CheckCircle className="h-4 w-4 text-success-500" />
      case 'failed':
        return <XCircle className="h-4 w-4 text-danger-500" />
      case 'running':
        return <Clock className="h-4 w-4 text-warning-500 animate-spin" />
      default:
        return null
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-lg shadow-xl w-full max-w-7xl h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-semibold text-gray-900">
              {problemId}. {problemTitle}
            </h2>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm"
            >
              {languages.map((lang) => (
                <option key={lang.id} value={lang.id}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={handleReset}
              className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-600 hover:text-gray-900"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="flex-1 flex">
          {/* Code Editor */}
          <div className="flex-1 flex flex-col">
            <div className="flex-1">
              <Editor
                height="100%"
                language={language}
                value={code}
                onChange={(value) => setCode(value || '')}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: 'JetBrains Mono',
                  lineNumbers: 'on',
                  roundedSelection: false,
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                }}
              />
            </div>
            
            {/* Action Buttons */}
            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={handleRunCode}
                    disabled={isRunning}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
                  >
                    <Play className="h-4 w-4" />
                    <span>Run Code</span>
                  </button>
                  
                  <button
                    onClick={handleSubmit}
                    disabled={isRunning}
                    className="flex items-center space-x-2 px-4 py-2 bg-success-600 text-white rounded-lg hover:bg-success-700 disabled:opacity-50"
                  >
                    <Zap className="h-4 w-4" />
                    <span>Submit</span>
                  </button>
                </div>
                
                {executionTime && (
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>Execution Time: {executionTime}ms</span>
                    {memoryUsage && <span>Memory: {memoryUsage}MB</span>}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="w-96 border-l border-gray-200 flex flex-col">
            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              {[
                { id: 'problem', label: 'Problem' },
                { id: 'testcases', label: 'Test Cases' },
                { id: 'results', label: 'Results' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 px-4 py-2 text-sm font-medium ${
                    activeTab === tab.id
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {activeTab === 'problem' && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900">Problem Description</h3>
                  <p className="text-gray-600 text-sm">
                    Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
                  </p>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Example 1:</h4>
                    <div className="bg-gray-50 p-3 rounded text-sm">
                      <p><strong>Input:</strong> nums = [2,7,11,15], target = 9</p>
                      <p><strong>Output:</strong> [0,1]</p>
                      <p><strong>Explanation:</strong> Because nums[0] + nums[1] == 9, we return [0, 1].</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Constraints:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• 2 ≤ nums.length ≤ 10⁴</li>
                      <li>• -10⁹ ≤ nums[i] ≤ 10⁹</li>
                      <li>• -10⁹ ≤ target ≤ 10⁹</li>
                      <li>• Only one valid answer exists.</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'testcases' && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900">Test Cases</h3>
                  <div className="space-y-3">
                    {testCases.map((testCase) => (
                      <div key={testCase.id} className="border border-gray-200 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-900">
                            Test Case {testCase.id}
                          </span>
                          {testCase.status && getStatusIcon(testCase.status)}
                        </div>
                        <div className="text-xs text-gray-600 space-y-1">
                          <p><strong>Input:</strong> {testCase.input}</p>
                          <p><strong>Expected:</strong> {testCase.expectedOutput}</p>
                          {testCase.actualOutput && (
                            <p><strong>Actual:</strong> {testCase.actualOutput}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'results' && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900">Execution Results</h3>
                  
                  {isRunning ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
                      <p className="text-gray-600">Running test cases...</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {testCases.map((testCase) => (
                        <div key={testCase.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <span className="text-sm">Test Case {testCase.id}</span>
                          {testCase.status && getStatusIcon(testCase.status)}
                        </div>
                      ))}
                      
                      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                        <div className="text-sm space-y-1">
                          <p><strong>Execution Time:</strong> {executionTime}ms</p>
                          {memoryUsage && <p><strong>Memory Usage:</strong> {memoryUsage}MB</p>}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
