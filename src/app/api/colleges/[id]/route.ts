import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params

    const college = await prisma.college.findUnique({
      where: { id },
    })

    if (!college) {
      return NextResponse.json({ error: 'College not found' }, { status: 404 })
    }

    const formatted = {
      ...college,
      placements: typeof college.placements === 'string'
        ? JSON.parse(college.placements)
        : college.placements,
    }

    return NextResponse.json(formatted)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to fetch college' }, { status: 500 })
  }
}