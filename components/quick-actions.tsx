import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Search, BarChart3 } from "lucide-react";
import { Link } from "wouter";

export function QuickActions() {
  const actions = [
    {
      title: "Create New Circle",
      description: "Start your savings journey",
      icon: Plus,
      href: "/create",
      className: "bg-gradient-purple hover:scale-105 transition-transform",
      iconBg: "bg-white/20",
    },
    {
      title: "Browse Public Circles",
      description: "Join existing communities",
      icon: Search,
      href: "/",
      className: "bg-secondary hover:bg-secondary/80 transition-colors",
      iconBg: "bg-cyan-500/20",
      iconColor: "text-cyan-400",
    },
    {
      title: "View Analytics",
      description: "Track your savings progress",
      icon: BarChart3,
      href: "/",
      className: "bg-secondary hover:bg-secondary/80 transition-colors",
      iconBg: "bg-emerald-500/20",
      iconColor: "text-emerald-400",
    },
  ];

  return (
    <Card className="bg-gradient-glass backdrop-blur-sm border-border/50">
      <CardHeader>
        <CardTitle className="text-xl font-bold">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {actions.map((action) => (
          <Link key={action.title} href={action.href}>
            <Button
              variant="ghost"
              className={`w-full p-4 h-auto text-left justify-start ${action.className}`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 ${action.iconBg} rounded-lg flex items-center justify-center`}>
                  <action.icon className={`w-5 h-5 ${action.iconColor || "text-white"}`} />
                </div>
                <div>
                  <h4 className="font-semibold">{action.title}</h4>
                  <p className="text-sm opacity-80">{action.description}</p>
                </div>
              </div>
            </Button>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
