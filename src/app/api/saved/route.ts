import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const saved = await prisma.savedCollege.findMany({
      where: { userId: session.user.id },
      include: { college: true },
    })

    return NextResponse.json(saved.map(s => s.college))
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch saved colleges' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { collegeId } = await req.json()

    const existing = await prisma.savedCollege.findUnique({
      where: { userId_collegeId: { userId: session.user.id, collegeId } },
    })

    if (existing) {
      await prisma.savedCollege.delete({
        where: { userId_collegeId: { userId: session.user.id, collegeId } },
      })
      return NextResponse.json({ saved: false })
    }

    await prisma.savedCollege.create({
      data: { userId: session.user.id, collegeId },
    })

    return NextResponse.json({ saved: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update saved college' }, { status: 500 })
  }
}