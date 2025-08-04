import { Header } from '@/components/header'
import { StatsCards } from '@/components/stats-cards'  
import { CircleCard } from '@/components/circle-card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import Link from 'next/link'

// This would come from your API in a real app
async function getDashboardData() {
  // Mock data - in real app, this would be an API call
  const publicCircles = [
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

  const userStats = {
    activeCircles: 2,
    totalSaved: "2900.00",
    nextPayout: "5000.00"
  }

  return { publicCircles, userStats }
}

export default async function Dashboard() {
  const { publicCircles, userStats } = await getDashboardData()
  
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-purple-400 to-purple-600 bg-clip-text text-transparent mb-4">
            Ahjoor
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Join decentralized savings circles on Starknet. Save with USDC and USDT stablecoins in a community-driven financial ecosystem.
          </p>
          <Link href="/create">
            <Button size="lg" className="bg-gradient-purple hover:bg-gradient-purple/90 text-white">
              <Plus className="mr-2 h-5 w-5" />
              Create New Circle
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <StatsCards stats={userStats} />

        {/* Public Circles */}
        <section className="mt-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">Public Circles</h2>
            <p className="text-sm text-muted-foreground">
              {publicCircles.length} active circles
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicCircles.map((circle) => (
              <CircleCard key={circle.id} circle={circle} />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}