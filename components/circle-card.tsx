'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

interface Circle {
  id: string;
  name: string;
  description?: string;
  contributionAmount: string;
  currency: string;
  frequency: string;
  maxMembers: number;
  currentMembers: number;
  currentRound: number;
  totalRounds: number;
  isActive: boolean;
  isPublic: boolean;
  creatorId: string;
  createdAt: Date;
  nextPayoutDate: Date;
}

interface CircleCardProps {
  circle: Circle;
  className?: string;
}

export function CircleCard({ circle, className = "" }: CircleCardProps) {
  const getStatusColor = (circle: Circle) => {
    return circle.isActive ? "text-green-400" : "text-muted-foreground";
  };

  const getStatusText = (circle: Circle) => {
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
          <p className="text-sm text-muted-foreground mb-2">
            ${circle.contributionAmount} {circle.currency} • {circle.frequency}
          </p>
          <Progress 
            value={(circle.currentRound / circle.totalRounds) * 100} 
            className="h-2" 
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Next: {circle.nextPayoutDate.toLocaleDateString()}
          </div>
          <Link href={`/circle/${circle.id}`}>
            <Button variant="outline" size="sm">
              View Details
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
