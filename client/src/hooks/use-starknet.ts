import { useState, useEffect, useCallback } from "react";
import { 
  connectWallet, 
  disconnectWallet, 
  getWalletState, 
  getSavingsCircleContract,
  type WalletState 
} from "@/lib/starknet";
import { useToast } from "@/hooks/use-toast";

export const useStarknet = () => {
  const [walletState, setWalletState] = useState<WalletState>(() => getWalletState());
  const [isConnecting, setIsConnecting] = useState(false);
  const { toast } = useToast();

  const connect = useCallback(async () => {
    if (isConnecting) return;
    
    setIsConnecting(true);
    try {
      const newState = await connectWallet();
      setWalletState(newState);
      
      if (newState.isConnected) {
        toast({
          title: "Wallet Connected",
          description: `Connected to ${newState.address?.slice(0, 6)}...${newState.address?.slice(-4)}`,
        });
      } else if (newState.error) {
        toast({
          title: "Connection Failed",
          description: newState.error,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Connection Error",
        description: error instanceof Error ? error.message : "Unknown error",
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  }, [isConnecting, toast]);

  const disconnect = useCallback(async () => {
    try {
      await disconnectWallet();
      setWalletState(getWalletState());
      toast({
        title: "Wallet Disconnected",
        description: "Successfully disconnected from wallet",
      });
    } catch (error) {
      toast({
        title: "Disconnect Error",
        description: error instanceof Error ? error.message : "Unknown error",
        variant: "destructive",
      });
    }
  }, [toast]);

  const getContract = useCallback(() => {
    return getSavingsCircleContract();
  }, []);

  // Check wallet state on mount
  useEffect(() => {
    const currentState = getWalletState();
    setWalletState(currentState);
  }, []);

  return {
    isConnected: walletState.isConnected,
    address: walletState.address,
    usdcBalance: walletState.usdcBalance,
    usdtBalance: walletState.usdtBalance,
    error: walletState.error,
    isConnecting,
    connect,
    disconnect,
    getContract,
  };
};