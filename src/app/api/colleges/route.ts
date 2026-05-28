import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const search = searchParams.get('search') || ''
    const state = searchParams.get('state') || ''
    const type = searchParams.get('type') || ''
    const sort = searchParams.get('sort') || 'rating'
    const page = parseInt(searchParams.get('page') || '1')
    const limit = 6

    const where: any = {}

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { location: { contains: search, mode: 'insensitive' } },
      ]
    }
    if (state) where.state = state
    if (type) where.type = type

    const orderBy: any = {}
    if (sort === 'rating') orderBy.rating = 'desc'
    if (sort === 'fees_low') orderBy.fees = 'asc'
    if (sort === 'fees_high') orderBy.fees = 'desc'

    const [colleges, total] = await Promise.all([
      prisma.college.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.college.count({ where }),
    ])

    return NextResponse.json({ colleges, total, pages: Math.ceil(total / limit) })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch colleges' }, { status: 500 })
  }
}