import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { DollarSign } from "lucide-react";

const mockAddress = "0x742d35Cc6634C0532925a3b8D8Cf434dd31e45Bc";

export function Header() {
  const { data: user } = useQuery({
    queryKey: ["/api/user", mockAddress],
  });

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer">
              <div className="w-10 h-10 bg-gradient-purple rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gradient-purple">Ahjoor</h1>
                <p className="text-xs text-muted-foreground">Savings Circles</p>
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/">
              <a className="text-foreground hover:text-primary transition-colors">Dashboard</a>
            </Link>
            <Link href="/">
              <a className="text-muted-foreground hover:text-foreground transition-colors">My Circles</a>
            </Link>
            <Link href="/">
              <a className="text-muted-foreground hover:text-foreground transition-colors">Explore</a>
            </Link>
            <Link href="/">
              <a className="text-muted-foreground hover:text-foreground transition-colors">Analytics</a>
            </Link>
          </nav>

          {/* Wallet Connection */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:block text-right">
              <p className="text-sm text-foreground">
                {user?.address.slice(0, 6)}...{user?.address.slice(-4)}
              </p>
              <p className="text-xs text-muted-foreground">
                Balance: <span>{user?.balance} ETH</span>
              </p>
            </div>
            <Button className="bg-gradient-purple hover:scale-105 transition-transform">
              Connected
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
