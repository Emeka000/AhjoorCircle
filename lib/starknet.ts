// Mock Starknet integration with USDC/USDT stablecoin support
// This provides a working interface for stablecoin savings circles without actual blockchain connections

// Contract addresses (mock for development)
export const CONTRACT_ADDRESSES = {
  SAVINGS_CIRCLE: "0x1234567890abcdef1234567890abcdef12345678", // Mock savings circle contract
  USDC_TOKEN: "0x053c91253bc9682c04929ca02ed00b3e423f6710d2ee7e0d5ebb06f3ecf368a8", // USDC token on Starknet
  USDT_TOKEN: "0x068f5c6a61780768455de69077e07e89787839bf8166decfbf92b645209c0fb8", // USDT token on Starknet
};

// Mock wallet state for development
let mockWalletState = {
  isConnected: false,
  address: null as string | null,
  usdcBalance: "5,000.00",
  usdtBalance: "2,500.00",
  error: null as string | null,
};

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  usdcBalance: string;
  usdtBalance: string;
  error: string | null;
}

export const getWalletState = (): WalletState => {
  return mockWalletState;
};

export const connectWallet = async (): Promise<WalletState> => {
  // Simulate wallet connection delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Mock successful connection with stablecoin balances
  mockWalletState = {
    isConnected: true,
    address: "0x02cdAb749380950e7a7c0deFf5ea8eDD716fEb3a2952aDd4E5659655077B8510",
    usdcBalance: "5,000.00",
    usdtBalance: "2,500.00",
    error: null,
  };
  
  return mockWalletState;
};

export const disconnectWallet = async (): Promise<void> => {
  mockWalletState = {
    isConnected: false,
    address: null,
    usdcBalance: "0",
    usdtBalance: "0",
    error: null,
  };
};

// Mock smart contract interactions for development
export class SavingsCircleContract {
  private contractAddress: string;

  constructor(contractAddress: string) {
    this.contractAddress = contractAddress;
  }

  async createCircle(params: {
    name: string;
    contributionAmount: string;
    maxMembers: number;
    frequency: string;
    token: 'USDC' | 'USDT';
  }): Promise<string> {
    if (!mockWalletState.isConnected) {
      throw new Error("No wallet connected");
    }

    // Mock transaction hash for development
    const txHash = `0x${Math.random().toString(16).slice(2)}${Math.random().toString(16).slice(2)}`;
    
    console.log("Creating Starknet savings circle with stablecoin:", params);
    
    return txHash;
  }

  async joinCircle(circleId: string): Promise<string> {
    if (!mockWalletState.isConnected) {
      throw new Error("No wallet connected");
    }

    const txHash = `0x${Math.random().toString(16).slice(2)}${Math.random().toString(16).slice(2)}`;
    console.log("Joining Starknet circle:", circleId);
    
    return txHash;
  }

  async makeContribution(circleId: string, amount: string, token: 'USDC' | 'USDT' = 'USDC'): Promise<string> {
    if (!mockWalletState.isConnected) {
      throw new Error("No wallet connected");
    }

    const txHash = `0x${Math.random().toString(16).slice(2)}${Math.random().toString(16).slice(2)}`;
    console.log("Making stablecoin contribution:", { circleId, amount, token });
    
    return txHash;
  }

  async claimPayout(circleId: string, token: 'USDC' | 'USDT' = 'USDC'): Promise<string> {
    if (!mockWalletState.isConnected) {
      throw new Error("No wallet connected");
    }

    const txHash = `0x${Math.random().toString(16).slice(2)}${Math.random().toString(16).slice(2)}`;
    console.log("Claiming stablecoin payout for circle:", { circleId, token });
    
    return txHash;
  }
}

export const getSavingsCircleContract = (): SavingsCircleContract => {
  return new SavingsCircleContract(CONTRACT_ADDRESSES.SAVINGS_CIRCLE);
};

// USDC Token Contract Interface for allowances and transfers
export class USDCTokenContract {
  private contractAddress: string;

  constructor(contractAddress: string) {
    this.contractAddress = contractAddress;
  }

  async approve(spender: string, amount: string): Promise<string> {
    if (!mockWalletState.isConnected) {
      throw new Error("No wallet connected");
    }

    const txHash = `0x${Math.random().toString(16).slice(2)}${Math.random().toString(16).slice(2)}`;
    console.log("Approving USDC spending:", { spender, amount });
    
    return txHash;
  }

  async allowance(owner: string, spender: string): Promise<string> {
    // Mock allowance check
    return "1000000000000"; // Return high allowance for demo
  }

  async balanceOf(account: string): Promise<string> {
    if (account === mockWalletState.address) {
      return mockWalletState.usdcBalance.replace(/,/g, ''); // Remove commas for calculation
    }
    return "0";
  }

  async transfer(to: string, amount: string): Promise<string> {
    if (!mockWalletState.isConnected) {
      throw new Error("No wallet connected");
    }

    const txHash = `0x${Math.random().toString(16).slice(2)}${Math.random().toString(16).slice(2)}`;
    console.log("Transferring USDC:", { to, amount });
    
    return txHash;
  }
}

export const getUSDCTokenContract = (): USDCTokenContract => {
  return new USDCTokenContract(CONTRACT_ADDRESSES.USDC_TOKEN);
};

export const getUSDTTokenContract = (): USDCTokenContract => {
  return new USDCTokenContract(CONTRACT_ADDRESSES.USDT_TOKEN);
};