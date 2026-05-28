'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'

interface College {
  id: string
  name: string
  location: string
  state: string
  type: string
  fees: number
  rating: number
  courses: string[]
  overview: string
}

export default function Home() {
  const { data: session } = useSession()
  const [colleges, setColleges] = useState<College[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [state, setState] = useState('')
  const [type, setType] = useState('')
  const [sort, setSort] = useState('rating')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [savedIds, setSavedIds] = useState<string[]>([])
  const [compareList, setCompareList] = useState<string[]>([])

  const fetchColleges = useCallback(async () => {
    setLoading(true)
    const params = new URLSearchParams({ search, state, type, sort, page: String(page) })
    const res = await fetch(`/api/colleges?${params}`)
    const data = await res.json()
    setColleges(data.colleges)
    setTotalPages(data.pages)
    setLoading(false)
  }, [search, state, type, sort, page])

  const fetchSaved = useCallback(async () => {
    if (!session) return
    const res = await fetch('/api/saved')
    const data = await res.json()
    setSavedIds(data.map((c: College) => c.id))
  }, [session])

  useEffect(() => { fetchColleges() }, [fetchColleges])
  useEffect(() => { fetchSaved() }, [fetchSaved])

  const toggleSave = async (collegeId: string) => {
    if (!session) { window.location.href = '/auth/login'; return }
    const res = await fetch('/api/saved', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ collegeId }),
    })
    const data = await res.json()
    setSavedIds(prev => data.saved ? [...prev, collegeId] : prev.filter(id => id !== collegeId))
  }

  const toggleCompare = (collegeId: string) => {
    setCompareList(prev => {
      if (prev.includes(collegeId)) return prev.filter(id => id !== collegeId)
      if (prev.length >= 3) { alert('You can compare max 3 colleges'); return prev }
      return [...prev, collegeId]
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Find Your Perfect College</h1>
        <p className="text-gray-500 text-lg">Search, compare and save colleges across India</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="text"
            placeholder="Search colleges by name or city..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1) }}
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={state}
            onChange={e => { setState(e.target.value); setPage(1) }}
            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All States</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Delhi">Delhi</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Rajasthan">Rajasthan</option>
          </select>
          <select
            value={type}
            onChange={e => { setType(e.target.value); setPage(1) }}
            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Types</option>
            <option value="Government">Government</option>
            <option value="Private">Private</option>
          </select>
          <select
            value={sort}
            onChange={e => { setSort(e.target.value); setPage(1) }}
            className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="rating">Sort: Top Rated</option>
            <option value="fees_low">Sort: Fees Low to High</option>
            <option value="fees_high">Sort: Fees High to Low</option>
          </select>
        </div>
      </div>

      {/* College Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 animate-pulse">
              <div className="h-5 bg-gray-200 rounded mb-3 w-3/4"></div>
              <div className="h-4 bg-gray-100 rounded mb-2 w-1/2"></div>
              <div className="h-4 bg-gray-100 rounded mb-4 w-1/3"></div>
              <div className="h-16 bg-gray-100 rounded"></div>
            </div>
          ))}
        </div>
      ) : colleges.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-xl">No colleges found</p>
          <p className="text-sm mt-2">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {colleges.map(college => (
            <div key={college.id} className="bg-white rounded-2xl border border-gray-200 hover:shadow-md transition-shadow p-6 flex flex-col">
              
              {/* Header */}
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 text-base leading-tight">{college.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">{college.location}, {college.state}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ml-2 ${college.type === 'Government' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'}`}>
                  {college.type}
                </span>
              </div>

              {/* Rating & Fees */}
              <div className="flex gap-4 mb-3">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-400">★</span>
                  <span className="text-sm font-medium text-gray-700">{college.rating}</span>
                </div>
                <div className="text-sm text-gray-500">
                  ₹{(college.fees / 100000).toFixed(1)}L/yr
                </div>
              </div>

              {/* Courses */}
              <div className="flex flex-wrap gap-1 mb-3">
                {college.courses.slice(0, 3).map(course => (
                  <span key={course} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">{course}</span>
                ))}
                {college.courses.length > 3 && (
                  <span className="text-xs text-gray-400">+{college.courses.length - 3} more</span>
                )}
              </div>

              {/* Overview */}
              <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1 line-clamp-2">{college.overview}</p>

              {/* Actions */}
              <div className="flex gap-2 mt-auto">
                <Link
                  href={`/colleges/${college.id}`}
                  className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded-xl font-medium transition-colors"
                >
                  View Details
                </Link>
                <button
                  onClick={() => toggleSave(college.id)}
                  className={`px-3 py-2 rounded-xl border text-sm transition-colors ${savedIds.includes(college.id) ? 'bg-red-50 border-red-200 text-red-500' : 'border-gray-200 text-gray-500 hover:border-blue-300'}`}
                >
                  {savedIds.includes(college.id) ? '♥' : '♡'}
                </button>
                <button
                  onClick={() => toggleCompare(college.id)}
                  className={`px-3 py-2 rounded-xl border text-sm transition-colors ${compareList.includes(college.id) ? 'bg-blue-50 border-blue-300 text-blue-600' : 'border-gray-200 text-gray-500 hover:border-blue-300'}`}
                >
                  ⚖
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-xl border border-gray-200 text-sm disabled:opacity-40 hover:bg-gray-50"
          >
            Previous
          </button>
          <span className="px-4 py-2 text-sm text-gray-600">Page {page} of {totalPages}</span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-xl border border-gray-200 text-sm disabled:opacity-40 hover:bg-gray-50"
          >
            Next
          </button>
        </div>
      )}

      {/* Compare Bar */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg p-4 z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <p className="text-sm text-gray-600 font-medium">{compareList.length} college(s) selected for comparison</p>
            <div className="flex gap-3">
              <button onClick={() => setCompareList([])} className="text-sm text-gray-500 hover:text-gray-700">Clear</button>
              <Link
                href={`/colleges/compare?ids=${compareList.join(',')}`}
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded-xl font-medium transition-colors"
              >
                Compare Now
              </Link>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}