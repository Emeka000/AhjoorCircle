import { NextResponse } from 'next/server'

// Mock user stats
const mockStats = {
  activeCircles: 2,
  totalSaved: "2900.00",
  nextPayout: "5000.00"
}

export async function GET() {
  return NextResponse.json(mockStats)
}