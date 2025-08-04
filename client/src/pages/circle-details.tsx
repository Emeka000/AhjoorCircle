import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, Users, DollarSign, Calendar, TrendingUp } from "lucide-react";
import { Link } from "wouter";

const mockUserId = "user1";

export default function CircleDetails() {
  const [, params] = useRoute("/circle/:id");
  const circleId = params?.id;

  const { data: circle, isLoading } = useQuery({
    queryKey: ["/api/circle", circleId],
    enabled: !!circleId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="w-24 h-10 bg-muted rounded mb-4" />
            <div className="w-64 h-8 bg-muted rounded mb-2" />
            <div className="w-96 h-5 bg-muted rounded mb-8" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-64 bg-muted rounded-2xl" />
                <div className="h-48 bg-muted rounded-2xl" />
              </div>
              <div className="space-y-6">
                <div className="h-32 bg-muted rounded-2xl" />
                <div className="h-64 bg-muted rounded-2xl" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!circle) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Circle Not Found</h1>
            <Link href="/">
              <Button>Back to Dashboard</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const isUserTurn = circle ? circle.userMember?.position === (circle.currentRound || 1) + 1 : false;
  const poolSize = circle ? parseFloat(circle.contributionAmount) * (circle.currentMembers || 1) : 0;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 bg-gradient-purple rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">
                {circle ? getInitials(circle.name) : 'C'}
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-bold">{circle?.name || 'Loading...'}</h1>
              <p className="text-muted-foreground">{circle?.description || ''}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Badge variant={circle?.isActive ? "default" : "secondary"} className="bg-gradient-purple">
              {circle?.isActive ? "Active" : "Completed"}
            </Badge>
            <Badge variant="outline">
              {circle?.frequency ? circle.frequency.charAt(0).toUpperCase() + circle.frequency.slice(1) : 'Monthly'}
            </Badge>
            <Badge variant="outline">
              {circle?.currentMembers || 0}/{circle?.maxMembers || 0} Members
            </Badge>
            {isUserTurn && (
              <Badge className="bg-yellow-500 text-black">
                Your Turn!
              </Badge>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Overview */}
            <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Circle Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Round {circle?.currentRound || 1} of {circle?.totalRounds || 1}</span>
                    <span>{circle ? Math.round(circle.progress) : 0}% Complete</span>
                  </div>
                  <Progress value={circle?.progress || 0} className="h-3" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-secondary/50 rounded-xl">
                    <DollarSign className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <p className="text-xs text-muted-foreground mb-1">Pool Size</p>
                    <p className="font-semibold">{circle ? (parseFloat(circle.contributionAmount) * (circle.currentMembers || 1)).toFixed(2) : '0'} STRK</p>
                  </div>
                  <div className="text-center p-4 bg-secondary/50 rounded-xl">
                    <Calendar className="w-6 h-6 mx-auto mb-2 text-cyan-400" />
                    <p className="text-xs text-muted-foreground mb-1">Next Payout</p>
                    <p className="font-semibold">{circle?.nextPayoutDays || 0} days</p>
                  </div>
                  <div className="text-center p-4 bg-secondary/50 rounded-xl">
                    <TrendingUp className="w-6 h-6 mx-auto mb-2 text-emerald-400" />
                    <p className="text-xs text-muted-foreground mb-1">Contribution</p>
                    <p className="font-semibold">{circle?.contributionAmount || '0'} STRK</p>
                  </div>
                  <div className="text-center p-4 bg-secondary/50 rounded-xl">
                    <Users className="w-6 h-6 mx-auto mb-2 text-yellow-400" />
                    <p className="text-xs text-muted-foreground mb-1">Your Position</p>
                    <p className="font-semibold">#{circle?.userMember?.position || "N/A"}</p>
                  </div>
                </div>

                {isUserTurn && (
                  <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
                    <h4 className="font-semibold text-yellow-400 mb-2">🎉 It's Your Turn!</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      You're next in line to receive the pool payout of {circle ? (parseFloat(circle.contributionAmount) * (circle.currentMembers || 1)).toFixed(2) : '0'} STRK.
                    </p>
                    <Button className="bg-yellow-500 text-black hover:bg-yellow-400">
                      Claim Payout
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Members List */}
            <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Circle Members</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {circle && circle.members && circle.members.map((member, index) => (
                    <div
                      key={member.id}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        member.position === (circle.currentRound || 1) + 1
                          ? "bg-yellow-500/20 border border-yellow-500/50"
                          : member.hasReceived
                          ? "bg-emerald-500/20 border border-emerald-500/50"
                          : "bg-secondary/50"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarFallback className="bg-primary">
                            {getInitials(member.user.username || "U")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">
                            {member.user.username || `User ${member.user.address.slice(-4)}`}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {member.user.address.slice(0, 6)}...{member.user.address.slice(-4)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">Position #{member.position}</p>
                        <div className="flex items-center space-x-2">
                          {member.position === (circle.currentRound || 1) + 1 && (
                            <Badge className="bg-yellow-500 text-black text-xs">Next</Badge>
                          )}
                          {member.hasReceived && (
                            <Badge className="bg-emerald-500 text-xs">Received</Badge>
                          )}
                          {member.position < (circle.currentRound || 1) && !member.hasReceived && (
                            <Badge variant="secondary" className="text-xs">Pending</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  className={`w-full ${isUserTurn 
                    ? "bg-yellow-500 text-black hover:bg-yellow-400" 
                    : "bg-gradient-purple hover:scale-105 transition-transform"
                  }`}
                >
                  {isUserTurn ? "Claim Payout" : "Make Contribution"}
                </Button>
                <Button variant="outline" className="w-full">
                  View Transaction History
                </Button>
                <Button variant="outline" className="w-full">
                  Export Data
                </Button>
              </CardContent>
            </Card>

            {/* Circle Info */}
            <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Circle Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Created by</p>
                  <p className="font-medium">{circle?.creator?.username || "Anonymous"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Created on</p>
                  <p className="font-medium">{circle?.createdAt ? new Date(circle.createdAt).toLocaleDateString() : 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Visibility</p>
                  <p className="font-medium">{circle?.isPublic ? "Public" : "Private"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Next Payout Date</p>
                  <p className="font-medium">
                    {circle?.nextPayoutDate ? new Date(circle.nextPayoutDate).toLocaleDateString() : "TBD"}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
