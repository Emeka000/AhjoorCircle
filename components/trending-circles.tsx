import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { CircleWithMembers } from "@shared/schema";

const mockUserId = "user1";

export function TrendingCircles() {
  const { toast } = useToast();
  const { data: circles, isLoading } = useQuery({
    queryKey: ["/api/circles/public"],
  });

  const handleJoinCircle = async (circleId: string) => {
    try {
      // Mock join circle functionality
      toast({
        title: "Success!",
        description: "Successfully joined the circle",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to join circle",
        variant: "destructive",
      });
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getGradientColor = (index: number) => {
    const colors = [
      "bg-gradient-purple",
      "bg-cyan-500",
      "bg-emerald-500",
      "bg-yellow-500",
      "bg-pink-500",
    ];
    return colors[index % colors.length];
  };

  if (isLoading) {
    return (
      <Card className="lg:col-span-2 bg-gradient-glass backdrop-blur-sm border-border/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="w-32 h-6 bg-muted animate-pulse rounded" />
            <div className="w-20 h-4 bg-muted animate-pulse rounded" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl animate-pulse">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-muted rounded-xl" />
                <div className="space-y-2">
                  <div className="w-24 h-4 bg-muted rounded" />
                  <div className="w-32 h-3 bg-muted rounded" />
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right space-y-1">
                  <div className="w-16 h-4 bg-muted rounded" />
                  <div className="w-12 h-3 bg-muted rounded" />
                </div>
                <div className="w-16 h-8 bg-muted rounded" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  // Mock trending circles for Starknet
  const mockTrendingCircles: CircleWithMembers[] = [
    {
      id: "trending1",
      name: "Starknet Validators",
      description: "Monthly circle for network validators",
      contributionAmount: "1000.0",
      frequency: "monthly",
      maxMembers: 10,
      currentMembers: 6,
      currentRound: 1,
      totalRounds: 10,
      isActive: true,
      isPublic: true,
      creatorId: "creator1",
      createdAt: new Date(),
      nextPayoutDate: new Date(),
      creator: { id: "creator1", address: "0x01234", username: "ValidatorPro", balance: "5000", createdAt: new Date() },
      members: [],
      progress: 10,
      nextPayoutDays: 30,
    },
    {
      id: "trending2",
      name: "Cairo Guild",
      description: "Weekly circle for Cairo developers",
      contributionAmount: "300.0",
      frequency: "weekly",
      maxMembers: 8,
      currentMembers: 4,
      currentRound: 1,
      totalRounds: 8,
      isActive: true,
      isPublic: true,
      creatorId: "creator2",
      createdAt: new Date(),
      nextPayoutDate: new Date(),
      creator: { id: "creator2", address: "0x05678", username: "CairoDev", balance: "2500", createdAt: new Date() },
      members: [],
      progress: 12,
      nextPayoutDays: 7,
    },
    {
      id: "trending3",
      name: "L2 Builders",
      description: "Bi-weekly circle for L2 entrepreneurs",
      contributionAmount: "750.0",
      frequency: "bi-weekly",
      maxMembers: 12,
      currentMembers: 9,
      currentRound: 1,
      totalRounds: 12,
      isActive: true,
      isPublic: true,
      creatorId: "creator3",
      createdAt: new Date(),
      nextPayoutDate: new Date(),
      creator: { id: "creator3", address: "0x09876", username: "L2Builder", balance: "8000", createdAt: new Date() },
      members: [],
      progress: 8,
      nextPayoutDays: 14,
    },
  ];

  return (
    <Card className="lg:col-span-2 bg-gradient-glass backdrop-blur-sm border-border/50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold">Trending Circles</CardTitle>
          <span className="text-sm text-muted-foreground">Open to join</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {mockTrendingCircles.map((circle, index) => (
          <div
            key={circle.id}
            className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl hover:bg-secondary transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 ${getGradientColor(index)} rounded-xl flex items-center justify-center`}>
                <span className="text-white font-bold">{getInitials(circle.name)}</span>
              </div>
              <div>
                <h4 className="font-semibold">{circle.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {circle.frequency.charAt(0).toUpperCase() + circle.frequency.slice(1)} • {circle.currentMembers}/{circle.maxMembers} members
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-semibold">{circle.contributionAmount} STRK</p>
                <p className="text-xs text-muted-foreground">per {circle.frequency === "bi-weekly" ? "2 weeks" : circle.frequency.slice(0, -2)}</p>
              </div>
              <Button
                onClick={() => handleJoinCircle(circle.id)}
                className="bg-gradient-purple hover:scale-105 transition-transform"
                size="sm"
              >
                Join
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
