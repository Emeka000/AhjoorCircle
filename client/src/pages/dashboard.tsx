import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { StatsCards } from "@/components/stats-cards";
import { CircleCard } from "@/components/circle-card";
import { QuickActions } from "@/components/quick-actions";
import { TrendingCircles } from "@/components/trending-circles";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const mockUserId = "user1";

export default function Dashboard() {
  const { data: userCircles, isLoading } = useQuery({
    queryKey: ["/api/user", mockUserId, "circles"],
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Build Wealth
            <span className="block text-gradient-purple">Together</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Join decentralized savings circles and achieve your financial goals with trusted community members.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/create">
              <Button size="lg" className="bg-gradient-purple hover:scale-105 transition-transform px-8 py-3 text-lg">
                Create Circle
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="px-8 py-3 text-lg">
              Browse Circles
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <StatsCards />

        {/* My Active Circles */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold">My Active Circles</h3>
            <Button variant="ghost" className="text-primary hover:text-primary/80">
              View All
            </Button>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="bg-gradient-glass backdrop-blur-sm border border-border/50 rounded-2xl p-6 animate-pulse">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-muted rounded-xl" />
                      <div className="space-y-2">
                        <div className="w-32 h-5 bg-muted rounded" />
                        <div className="w-24 h-4 bg-muted rounded" />
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <div className="w-16 h-4 bg-muted rounded" />
                      <div className="w-20 h-3 bg-muted rounded" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="w-full h-2 bg-muted rounded" />
                    <div className="grid grid-cols-3 gap-4">
                      {[...Array(3)].map((_, j) => (
                        <div key={j} className="text-center space-y-2">
                          <div className="w-12 h-3 bg-muted rounded mx-auto" />
                          <div className="w-16 h-4 bg-muted rounded mx-auto" />
                        </div>
                      ))}
                    </div>
                    <div className="flex space-x-3">
                      <div className="flex-1 h-10 bg-muted rounded" />
                      <div className="w-24 h-10 bg-muted rounded" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {userCircles?.map((circle, index) => (
                <CircleCard
                  key={circle.id}
                  circle={circle}
                  className={`animate-slideInUp`}
                  style={{ animationDelay: `${index * 0.1}s` } as any}
                />
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions & Browse Circles */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <QuickActions />
          <TrendingCircles />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-purple rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                  </svg>
                </div>
                <span className="text-lg font-bold">Ahjoor</span>
              </div>
              <p className="text-muted-foreground text-sm">Decentralized savings circles for the crypto community.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">How it Works</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Smart Contracts</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Telegram</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-muted-foreground text-sm">© 2024 Ahjoor. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Privacy</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Terms</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors text-sm">Audit</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
