'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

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

export default function SavedPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [colleges, setColleges] = useState<College[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login')
    }
  }, [status, router])

  useEffect(() => {
    const fetchSaved = async () => {
      if (!session) return
      const res = await fetch('/api/saved')
      const data = await res.json()
      setColleges(Array.isArray(data) ? data : [])
      setLoading(false)
    }
    fetchSaved()
  }, [session])

  const unsave = async (collegeId: string) => {
    await fetch('/api/saved', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ collegeId }),
    })
    setColleges(prev => prev.filter(c => c.id !== collegeId))
  }

  if (status === 'loading' || loading) return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="h-8 bg-gray-200 rounded w-48 mb-8 animate-pulse"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 animate-pulse">
            <div className="h-5 bg-gray-200 rounded mb-3 w-3/4"></div>
            <div className="h-4 bg-gray-100 rounded mb-2 w-1/2"></div>
            <div className="h-16 bg-gray-100 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Saved Colleges</h1>
        <p className="text-gray-500 text-sm mt-1">
          {colleges.length} college{colleges.length !== 1 ? 's' : ''} saved
        </p>
      </div>

      {/* Empty State */}
      {colleges.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">♡</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">No saved colleges yet</h2>
          <p className="text-gray-400 text-sm mb-6">Start exploring and save colleges you like</p>
          <Link
            href="/"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            Browse Colleges
          </Link>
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
                {(college.courses ?? []).slice(0, 3).map(course => (
                  <span key={course} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">{course}</span>
                ))}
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
                  onClick={() => unsave(college.id)}
                  className="px-3 py-2 rounded-xl border border-red-200 text-red-500 bg-red-50 hover:bg-red-100 text-sm transition-colors"
                >
                  ♥
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}