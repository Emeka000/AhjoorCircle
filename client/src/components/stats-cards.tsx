import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Users, DollarSign, TrendingUp, CheckCircle } from "lucide-react";

const mockUserId = "user1";

export function StatsCards() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/user", mockUserId, "stats"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="bg-gradient-glass backdrop-blur-sm border-border/50 animate-pulse">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-muted rounded-xl" />
                <div className="w-12 h-4 bg-muted rounded" />
              </div>
              <div className="w-16 h-8 bg-muted rounded mb-1" />
              <div className="w-20 h-4 bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const statCards = [
    {
      title: "Active Circles",
      value: stats?.activeCircles || 0,
      change: "+12%",
      icon: Users,
      color: "bg-gradient-purple",
      borderColor: "hover:border-primary/50",
    },
    {
      title: "Total Saved",
      value: `${stats?.totalSaved || "0"} STRK`,
      change: "+5.2%",
      icon: DollarSign,
      color: "bg-cyan-500",
      borderColor: "hover:border-cyan-500/50",
    },
    {
      title: "Next Payout",
      value: `${stats?.nextPayout || "0"} STRK`,
      change: "↗",
      icon: TrendingUp,
      color: "bg-yellow-500",
      borderColor: "hover:border-yellow-500/50",
    },
    {
      title: "Completed",
      value: stats?.completedCircles || 0,
      change: "100%",
      icon: CheckCircle,
      color: "bg-emerald-500",
      borderColor: "hover:border-emerald-500/50",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
      {statCards.map((stat, index) => (
        <Card key={stat.title} className={`bg-gradient-glass backdrop-blur-sm border-border/50 ${stat.borderColor} transition-all hover:scale-105 animate-slideInUp`} style={{ animationDelay: `${index * 0.1}s` }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-green-400 text-sm font-medium">{stat.change}</span>
            </div>
            <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
            <p className="text-muted-foreground">{stat.title}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
