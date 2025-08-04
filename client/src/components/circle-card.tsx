import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import type { CircleWithMembers } from "@shared/schema";

interface CircleCardProps {
  circle: CircleWithMembers;
  className?: string;
}

export function CircleCard({ circle, className = "" }: CircleCardProps) {
  const getStatusColor = (circle: CircleWithMembers) => {
    if (circle.userMember?.position === (circle.currentRound || 1) + 1) {
      return "text-yellow-400";
    }
    return circle.isActive ? "text-green-400" : "text-muted-foreground";
  };

  const getStatusText = (circle: CircleWithMembers) => {
    if (circle.userMember?.position === (circle.currentRound || 1) + 1) {
      return "Your Turn!";
    }
    return circle.isActive ? "Active" : "Completed";
  };

  const getGradientColor = (index: number) => {
    const colors = [
      "bg-gradient-purple",
      "bg-cyan-500",
      "bg-emerald-500",
      "bg-yellow-500",
      "bg-pink-500",
      "bg-indigo-500",
    ];
    return colors[index % colors.length];
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Card className={`bg-gradient-glass backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all animate-slideInUp ${className}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 ${getGradientColor(0)} rounded-xl flex items-center justify-center`}>
              <span className="text-white font-bold text-lg">
                {getInitials(circle.name)}
              </span>
            </div>
            <div>
              <h4 className="font-semibold text-lg">{circle.name}</h4>
              <p className="text-muted-foreground text-sm">
                {circle.currentMembers}/{circle.maxMembers} members
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className={`font-semibold ${getStatusColor(circle)}`}>
              {getStatusText(circle)}
            </p>
            <p className="text-xs text-muted-foreground">
              Round {circle.currentRound} of {circle.totalRounds}
            </p>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Progress</span>
            <span className="text-foreground">{Math.round(circle.progress)}%</span>
          </div>
          <Progress value={circle.progress} className="h-2" />
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <p className="text-muted-foreground text-xs mb-1">
              {circle.frequency.charAt(0).toUpperCase() + circle.frequency.slice(1)}
            </p>
            <p className="font-semibold">${circle.contributionAmount} {circle.currency || 'USDC'}</p>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground text-xs mb-1">Pool Size</p>
            <p className="font-semibold">
              ${(parseFloat(circle.contributionAmount) * (circle.currentMembers || 1)).toFixed(2)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground text-xs mb-1">
              {circle.userMember?.position === (circle.currentRound || 1) + 1 ? "Payout" : "Next Draw"}
            </p>
            <p className={`font-semibold ${circle.userMember?.position === (circle.currentRound || 1) + 1 ? "text-yellow-400" : "text-cyan-400"}`}>
              {circle.nextPayoutDays} days
            </p>
          </div>
        </div>

        <div className="flex space-x-3">
          <Link href={`/circle/${circle.id}`} className="flex-1">
            <Button 
              variant="outline" 
              className={`w-full ${circle.userMember?.position === (circle.currentRound || 1) + 1 
                ? "bg-yellow-500/20 hover:bg-yellow-500/30 border-yellow-500/50" 
                : "bg-primary/20 hover:bg-primary/30 border-primary/50"
              }`}
              size="sm"
            >
              {circle.userMember?.position === (circle.currentRound || 1) + 1 ? "Claim Payout" : "View Details"}
            </Button>
          </Link>
          <Button variant="secondary" size="sm" className="px-4">
            {circle.userMember?.position === (circle.currentRound || 1) + 1 ? "Details" : "Make Payment"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
