'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useSession } from 'next-auth/react'
import Link from 'next/link'

interface Placements {
  avgPackage: number
  highestPackage: number
  topRecruiters: string[]
}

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
  placements: Placements
}

export default function CollegeDetail() {
  const { id } = useParams()
  const { data: session } = useSession()
  const [college, setCollege] = useState<College | null>(null)
  const [loading, setLoading] = useState(true)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const fetchCollege = async () => {
      try {
        const res = await fetch(`/api/colleges/${id}`)
        const data = await res.json()
        if (data.error) {
          console.error('API error:', data.error)
          setLoading(false)
          return
        }
        setCollege(data)
      } catch (err) {
        console.error('Fetch failed:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchCollege()
  }, [id])

  useEffect(() => {
    const checkSaved = async () => {
      if (!session) return
      const res = await fetch('/api/saved')
      const data = await res.json()
      setSaved(data.some((c: College) => c.id === id))
    }
    checkSaved()
  }, [session, id])

  const toggleSave = async () => {
    if (!session) { window.location.href = '/auth/login'; return }
    const res = await fetch('/api/saved', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ collegeId: id }),
    })
    const data = await res.json()
    setSaved(data.saved)
  }

  if (loading) return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-2/3 mb-4"></div>
      <div className="h-4 bg-gray-100 rounded w-1/3 mb-8"></div>
      <div className="h-40 bg-gray-100 rounded"></div>
    </div>
  )

  if (!college) return (
    <div className="text-center py-20 text-gray-400">College not found</div>
  )

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">

      {/* Back */}
      <Link href="/" className="text-blue-600 text-sm hover:underline mb-6 inline-block">← Back to Colleges</Link>

      {/* Header Card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${college.type === 'Government' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'}`}>
                {college.type}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{college.name}</h1>
            <p className="text-gray-500">{college.location}, {college.state}</p>
          </div>
          <button
            onClick={toggleSave}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-colors ${saved ? 'bg-red-50 border-red-200 text-red-500' : 'border-gray-200 text-gray-600 hover:border-blue-300'}`}
          >
            {saved ? '♥ Saved' : '♡ Save College'}
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-500">★ {college.rating}</p>
            <p className="text-xs text-gray-500 mt-1">Rating</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">₹{(college.fees / 100000).toFixed(1)}L</p>
            <p className="text-xs text-gray-500 mt-1">Annual Fees</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{college.courses?.length ?? 0}</p>
            <p className="text-xs text-gray-500 mt-1">Programs</p>
          </div>
        </div>
      </div>

      {/* Overview */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Overview</h2>
        <p className="text-gray-600 leading-relaxed">{college.overview}</p>
      </div>

      {/* Courses */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Courses Offered</h2>
        <div className="flex flex-wrap gap-2">
          {(college.courses ?? []).map(course => (
            <span key={course} className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-xl text-sm font-medium">
              {course}
            </span>
          ))}
        </div>
      </div>

      {/* Placements */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Placement Statistics</h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-green-50 rounded-xl p-4">
            <p className="text-sm text-gray-500 mb-1">Average Package</p>
            <p className="text-xl font-bold text-green-600">
              ₹{((college.placements?.avgPackage ?? 0) / 100000).toFixed(1)}L
            </p>
          </div>
          <div className="bg-blue-50 rounded-xl p-4">
            <p className="text-sm text-gray-500 mb-1">Highest Package</p>
            <p className="text-xl font-bold text-blue-600">
              ₹{((college.placements?.highestPackage ?? 0) / 100000).toFixed(1)}L
            </p>
          </div>
        </div>
        <div>
          <p className="text-sm text-gray-500 mb-2">Top Recruiters</p>
          <div className="flex flex-wrap gap-2">
            {(college.placements?.topRecruiters ?? []).map(recruiter => (
              <span key={recruiter} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm">
                {recruiter}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="flex gap-3">
        <Link
          href={`/colleges/compare?ids=${college.id}`}
          className="flex-1 text-center bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-medium transition-colors"
        >
          Add to Compare
        </Link>
        <Link
          href="/"
          className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-colors"
        >
          Browse More Colleges
        </Link>
      </div>

    </div>
  )
}