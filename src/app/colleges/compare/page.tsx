'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Suspense } from 'react'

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

function CompareContent() {
  const searchParams = useSearchParams()
  const [colleges, setColleges] = useState<College[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const ids = searchParams.get('ids')?.split(',').filter(Boolean) ?? []

    const fetchColleges = async () => {
      const results = await Promise.all(
        ids.map(id => fetch(`/api/colleges/${id}`).then(r => r.json()))
      )
      setColleges(results.filter(c => !c.error))
      setLoading(false)
    }

    if (ids.length > 0) fetchColleges()
    else setLoading(false)
  }, [searchParams])

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="h-8 bg-gray-200 rounded w-48 mb-8 animate-pulse"></div>
      <div className="h-96 bg-gray-100 rounded-2xl animate-pulse"></div>
    </div>
  )

  if (colleges.length === 0) return (
    <div className="max-w-7xl mx-auto px-4 py-8 text-center">
      <div className="text-5xl mb-4">⚖</div>
      <h2 className="text-xl font-semibold text-gray-700 mb-2">No colleges to compare</h2>
      <p className="text-gray-400 text-sm mb-6">Go back and select colleges using the ⚖ button</p>
      <Link href="/" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-colors">
        Browse Colleges
      </Link>
    </div>
  )

  const rows = [
    {
      label: 'Location',
      render: (c: College) => `${c.location}, ${c.state}`,
    },
    {
      label: 'Type',
      render: (c: College) => (
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${c.type === 'Government' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'}`}>
          {c.type}
        </span>
      ),
    },
    {
      label: 'Rating',
      render: (c: College) => (
        <span className="flex items-center gap-1">
          <span className="text-yellow-400">★</span>
          <span className="font-semibold">{c.rating}</span>
        </span>
      ),
    },
    {
      label: 'Annual Fees',
      render: (c: College) => (
        <span className="font-semibold text-blue-600">₹{(c.fees / 100000).toFixed(1)}L</span>
      ),
    },
    {
      label: 'Avg Package',
      render: (c: College) => (
        <span className="font-semibold text-green-600">
          ₹{((c.placements?.avgPackage ?? 0) / 100000).toFixed(1)}L
        </span>
      ),
    },
    {
      label: 'Highest Package',
      render: (c: College) => (
        <span className="font-semibold text-purple-600">
          ₹{((c.placements?.highestPackage ?? 0) / 100000).toFixed(1)}L
        </span>
      ),
    },
    {
      label: 'Courses',
      render: (c: College) => (
        <div className="flex flex-wrap gap-1">
          {(c.courses ?? []).map(course => (
            <span key={course} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
              {course}
            </span>
          ))}
        </div>
      ),
    },
    {
      label: 'Top Recruiters',
      render: (c: College) => (
        <div className="flex flex-wrap gap-1">
          {(c.placements?.topRecruiters ?? []).map(r => (
            <span key={r} className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-lg">
              {r}
            </span>
          ))}
        </div>
      ),
    },
    {
      label: 'Overview',
      render: (c: College) => (
        <p className="text-sm text-gray-600 leading-relaxed">{c.overview}</p>
      ),
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link href="/" className="text-blue-600 text-sm hover:underline">← Back to Colleges</Link>
          <h1 className="text-2xl font-bold text-gray-900 mt-2">Compare Colleges</h1>
          <p className="text-gray-500 text-sm">Comparing {colleges.length} colleges side by side</p>
        </div>
      </div>

      {/* Compare Table */}
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">

        {/* College Headers */}
        <div className={`grid border-b border-gray-100`} style={{ gridTemplateColumns: `200px repeat(${colleges.length}, 1fr)` }}>
          <div className="p-4 bg-gray-50"></div>
          {colleges.map(college => (
            <div key={college.id} className="p-4 border-l border-gray-100">
              <h3 className="font-semibold text-gray-900 text-sm leading-tight">{college.name}</h3>
              <Link href={`/colleges/${college.id}`} className="text-xs text-blue-600 hover:underline mt-1 inline-block">
                View Details →
              </Link>
            </div>
          ))}
        </div>

        {/* Rows */}
        {rows.map((row, i) => (
          <div
            key={row.label}
            className={`grid border-b border-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
            style={{ gridTemplateColumns: `200px repeat(${colleges.length}, 1fr)` }}
          >
            <div className="p-4 font-medium text-gray-600 text-sm flex items-center">
              {row.label}
            </div>
            {colleges.map(college => (
              <div key={college.id} className="p-4 border-l border-gray-100 text-sm text-gray-700">
                {row.render(college)}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Action Row */}
      <div className={`grid mt-4 gap-4`} style={{ gridTemplateColumns: `200px repeat(${colleges.length}, 1fr)` }}>
        <div></div>
        {colleges.map(college => (
          <Link
            key={college.id}
            href={`/colleges/${college.id}`}
            className="text-center bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            View Full Details
          </Link>
        ))}
      </div>

    </div>
  )
}

export default function ComparePage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="h-96 bg-gray-100 rounded-2xl animate-pulse"></div>
      </div>
    }>
      <CompareContent />
    </Suspense>
  )
}