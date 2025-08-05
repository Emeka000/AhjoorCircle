'use client'

import { Header } from '@/components/header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, TrendingUp, DollarSign, Users, Calendar, PieChart, BarChart3, Activity } from 'lucide-react'
import Link from 'next/link'

// Mock analytics data - in real app this would come from API
const getAnalyticsData = () => ({
  overview: {
    totalSaved: "12,450.00",
    totalEarned: "3,200.00",
    activeCircles: 3,
    completedCircles: 2,
    successRate: 95.5,
    avgMonthlyContribution: "850.00"
  },
  circles: [
    {
      id: "circle1",
      name: "DeFi Builders USDC Circle",
      currency: "USDC",
      totalContributed: "4,500.00",
      received: "4,500.00",
      status: "completed",
      roi: 0,
      duration: 10
    },
    {
      id: "circle2", 
      name: "Cairo Developers USDT",
      currency: "USDT",
      totalContributed: "2,400.00",
      received: "0.00",
      status: "active",
      roi: 0,
      duration: 7
    },
    {
      id: "circle3",
      name: "Starknet Validators",
      currency: "USDC",
      totalContributed: "3,000.00",
      received: "0.00", 
      status: "active",
      roi: 0,
      duration: 12
    }
  ],
  monthlyData: [
    { month: "Jan", contributed: 800, received: 0 },
    { month: "Feb", contributed: 800, received: 0 },
    { month: "Mar", contributed: 1200, received: 4500 },
    { month: "Apr", contributed: 1200, received: 0 },
    { month: "May", contributed: 1200, received: 0 },
    { month: "Jun", contributed: 1200, received: 0 }
  ]
})

export default function Analytics() {
  const data = getAnalyticsData()
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500'
      case 'active': return 'bg-blue-500'
      case 'paused': return 'bg-yellow-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            Analytics Dashboard
          </h1>
          <p className="text-muted-foreground mt-2">
            Track your savings circle performance and financial growth
          </p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-purple rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-400 text-sm font-medium">+15.2%</span>
              </div>
              <h3 className="text-2xl font-bold">${data.overview.totalSaved}</h3>
              <p className="text-muted-foreground text-sm">Total Saved</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-cyan-500 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-400 text-sm font-medium">+8.5%</span>
              </div>
              <h3 className="text-2xl font-bold">${data.overview.totalEarned}</h3>
              <p className="text-muted-foreground text-sm">Total Earned</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-400 text-sm font-medium">{data.overview.successRate}%</span>
              </div>
              <h3 className="text-2xl font-bold">{data.overview.activeCircles}</h3>
              <p className="text-muted-foreground text-sm">Active Circles</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center">
                  <Activity className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-400 text-sm font-medium">Monthly</span>
              </div>
              <h3 className="text-2xl font-bold">${data.overview.avgMonthlyContribution}</h3>
              <p className="text-muted-foreground text-sm">Avg Contribution</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Monthly Performance Chart */}
          <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Monthly Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.monthlyData.map((month, index) => (
                  <div key={month.month} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{month.month}</span>
                      <span className="text-muted-foreground">
                        Contributed: ${month.contributed} | Received: ${month.received}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Progress 
                        value={(month.contributed / 1200) * 100} 
                        className="h-2"
                      />
                      <Progress 
                        value={month.received > 0 ? 100 : 0} 
                        className="h-2"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Portfolio Distribution */}
          <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Portfolio Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-gradient-purple rounded-full"></div>
                      <span className="text-sm">USDC Circles</span>
                    </div>
                    <span className="text-sm font-medium">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
                      <span className="text-sm">USDT Circles</span>
                    </div>
                    <span className="text-sm font-medium">35%</span>
                  </div>
                  <Progress value={35} className="h-2" />
                </div>

                <div className="pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Total USDC:</span>
                    <span>$8,100.00</span>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Total USDT:</span>
                    <span>$4,350.00</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Circle Performance Table */}
        <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle>Circle Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.circles.map((circle) => (
                <div key={circle.id} className="flex items-center justify-between p-4 rounded-lg bg-background/50">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 ${getStatusColor(circle.status)} rounded-full`}></div>
                      <div>
                        <h4 className="font-medium">{circle.name}</h4>
                        <p className="text-sm text-muted-foreground">{circle.currency} • {circle.duration} months</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm font-medium">${circle.totalContributed}</p>
                      <p className="text-xs text-muted-foreground">Contributed</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">${circle.received}</p>
                      <p className="text-xs text-muted-foreground">Received</p>
                    </div>
                    <Badge variant={circle.status === 'completed' ? 'default' : 'secondary'}>
                      {circle.status}
                    </Badge>
                    <Link href={`/circle/${circle.id}`}>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}