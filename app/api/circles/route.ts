import { NextRequest, NextResponse } from 'next/server'

// Mock data for development
const mockCircles = [
  {
    id: "circle1",
    name: "DeFi Builders USDC Circle", 
    description: "Monthly stablecoin savings for DeFi ecosystem builders",
    contributionAmount: "500.00",
    currency: "USDC",
    frequency: "monthly",
    maxMembers: 10,
    currentMembers: 8,
    currentRound: 3,
    totalRounds: 10,
    isActive: true,
    isPublic: true,
    creatorId: "user1",
    createdAt: new Date(),
    nextPayoutDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: "circle2",
    name: "Cairo Developers USDT",
    description: "Weekly stablecoin savings for Cairo smart contract developers", 
    contributionAmount: "200.00",
    currency: "USDT",
    frequency: "weekly",
    maxMembers: 12,
    currentMembers: 12,
    currentRound: 7,
    totalRounds: 12,
    isActive: true,
    isPublic: true,
    creatorId: "user1",
    createdAt: new Date(),
    nextPayoutDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
  }
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const filter = searchParams.get('filter')
  
  let circles = mockCircles
  
  if (filter === 'public') {
    circles = mockCircles.filter(circle => circle.isPublic)
  }
  
  return NextResponse.json(circles)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // In a real app, this would save to database
    const newCircle = {
      id: `circle_${Date.now()}`,
      ...body,
      currentMembers: 1,
      currentRound: 1,
      isActive: true,
      createdAt: new Date(),
      nextPayoutDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    }
    
    console.log("Created new circle:", newCircle)
    
    return NextResponse.json(newCircle, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create circle' }, { status: 500 })
  }
}