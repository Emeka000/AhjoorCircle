'use client'

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, Users, Calendar, DollarSign, Clock, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

// Mock data - in real app this would come from API
const getCircleData = (id: string) => ({
  id,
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
  members: [
    { id: "1", name: "Alice", position: 1, hasReceived: true, isCurrentUser: false },
    { id: "2", name: "Bob", position: 2, hasReceived: true, isCurrentUser: false },
    { id: "3", name: "You", position: 3, hasReceived: false, isCurrentUser: true },
    { id: "4", name: "David", position: 4, hasReceived: false, isCurrentUser: false },
    { id: "5", name: "Eve", position: 5, hasReceived: false, isCurrentUser: false },
    { id: "6", name: "Frank", position: 6, hasReceived: false, isCurrentUser: false },
    { id: "7", name: "Grace", position: 7, hasReceived: false, isCurrentUser: false },
    { id: "8", name: "Henry", position: 8, hasReceived: false, isCurrentUser: false },
  ]
});

export default function CircleDetails() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const [isJoining, setIsJoining] = useState(false);
  const [isContributing, setIsContributing] = useState(false);
  
  const circle = getCircleData(params.id as string);
  const isUserMember = circle.members.some(m => m.isCurrentUser);
  const userMember = circle.members.find(m => m.isCurrentUser);
  const progressPercentage = (circle.currentRound / circle.totalRounds) * 100;

  const handleJoinCircle = async () => {
    setIsJoining(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast({
        title: "Success!",
        description: "You've joined the circle",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to join circle",
        variant: "destructive",
      });
    } finally {
      setIsJoining(false);
    }
  };

  const handleContribute = async () => {
    setIsContributing(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast({
        title: "Contribution Sent!",
        description: `${circle.contributionAmount} ${circle.currency} contributed to the circle`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to contribute",
        variant: "destructive",
      });
    } finally {
      setIsContributing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {circle.name}
              </h1>
              <p className="text-muted-foreground mb-4">
                {circle.description}
              </p>
            </div>
            <Badge variant={circle.isActive ? "default" : "secondary"}>
              {circle.isActive ? "Active" : "Inactive"}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Circle Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Circle Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold">${circle.contributionAmount}</p>
                    <p className="text-sm text-muted-foreground">Per {circle.frequency}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">{circle.currentMembers}/{circle.maxMembers}</p>
                    <p className="text-sm text-muted-foreground">Members</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">{circle.currentRound}/{circle.totalRounds}</p>
                    <p className="text-sm text-muted-foreground">Rounds</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">{circle.currency}</p>
                    <p className="text-sm text-muted-foreground">Currency</p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Circle Progress</span>
                    <span className="text-sm text-muted-foreground">{Math.round(progressPercentage)}%</span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Members List */}
            <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Members ({circle.members.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {circle.members.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>{member.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{member.name}</p>
                          <p className="text-sm text-muted-foreground">Position #{member.position}</p>
                        </div>
                        {member.isCurrentUser && (
                          <Badge variant="outline" className="ml-2">You</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {member.hasReceived && (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        )}
                        <Badge variant={member.hasReceived ? "default" : "secondary"}>
                          {member.hasReceived ? "Received" : "Waiting"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="space-y-6">
            <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Next Payout</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="p-4 rounded-lg bg-primary/10">
                    <Clock className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <p className="text-2xl font-bold">
                      ${(parseFloat(circle.contributionAmount) * circle.currentMembers).toFixed(2)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {circle.nextPayoutDate.toLocaleDateString()}
                    </p>
                  </div>
                  
                  {userMember && (
                    <p className="text-sm text-muted-foreground">
                      You are #{userMember.position} in line
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {!isUserMember ? (
                  <Button 
                    onClick={handleJoinCircle}
                    disabled={isJoining || circle.currentMembers >= circle.maxMembers}
                    className="w-full bg-gradient-purple hover:bg-gradient-purple/90"
                  >
                    {isJoining ? "Joining..." : "Join Circle"}
                  </Button>
                ) : (
                  <>
                    <Button 
                      onClick={handleContribute}
                      disabled={isContributing}
                      className="w-full bg-gradient-purple hover:bg-gradient-purple/90"
                    >
                      {isContributing ? "Contributing..." : `Contribute ${circle.contributionAmount} ${circle.currency}`}
                    </Button>
                    <Button variant="outline" className="w-full">
                      View History
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}