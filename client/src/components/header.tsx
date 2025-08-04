import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { DollarSign, Wallet } from "lucide-react";
import { useStarknet } from "@/hooks/use-starknet";
import { ThemeToggle } from "@/components/theme-toggle";

const mockAddress = "0x02cdAb749380950e7a7c0deFf5ea8eDD716fEb3a2952aDd4E5659655077B8510";

export function Header() {
  const { data: user } = useQuery({
    queryKey: ["/api/user", mockAddress],
  });
  
  const { isConnected, address, usdcBalance, usdtBalance, isConnecting, connect, disconnect } = useStarknet();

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

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            {isConnected ? (
              <>
                <div className="hidden sm:block text-right">
                  <p className="text-sm text-foreground">
                    {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Connected'}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    USDC: <span>${usdcBalance}</span> | USDT: <span>${usdtBalance}</span>
                  </p>
                </div>
                <Button 
                  onClick={disconnect}
                  variant="outline"
                  className="bg-gradient-purple hover:scale-105 transition-transform"
                >
                  <Wallet className="w-4 h-4 mr-2" />
                  Connected
                </Button>
              </>
            ) : (
              <Button 
                onClick={connect}
                disabled={isConnecting}
                className="bg-gradient-purple hover:scale-105 transition-transform"
              >
                <Wallet className="w-4 h-4 mr-2" />
                {isConnecting ? "Connecting..." : "Connect Wallet"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
