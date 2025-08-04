import type { User, Circle, CircleMember, CircleWithMembers } from "@shared/schema";

// Mock user data
export const mockUser: User = {
  id: "user1",
  address: "0x742d35Cc6634C0532925a3b8D8Cf434dd31e45Bc",
  username: "CryptoTrader",
  balance: "2.45",
  createdAt: new Date(),
};

// Mock circles data
export const mockCircles: CircleWithMembers[] = [
  {
    id: "circle1",
    name: "Crypto Innovators Circle",
    description: "Monthly savings for crypto enthusiasts",
    contributionAmount: "0.5",
    frequency: "monthly",
    maxMembers: 10,
    currentMembers: 8,
    currentRound: 3,
    totalRounds: 10,
    isActive: true,
    isPublic: true,
    creatorId: mockUser.id,
    createdAt: new Date(),
    nextPayoutDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    creator: mockUser,
    members: [],
    progress: 30,
    nextPayoutDays: 5,
  },
  {
    id: "circle2",
    name: "Future Savers",
    description: "Weekly savings for future goals",
    contributionAmount: "0.2",
    frequency: "weekly",
    maxMembers: 12,
    currentMembers: 12,
    currentRound: 7,
    totalRounds: 12,
    isActive: true,
    isPublic: true,
    creatorId: mockUser.id,
    createdAt: new Date(),
    nextPayoutDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    creator: mockUser,
    members: [],
    userMember: {
      id: "member2",
      circleId: "circle2",
      userId: mockUser.id,
      position: 7,
      hasReceived: false,
      joinedAt: new Date(),
    },
    progress: 58,
    nextPayoutDays: 1,
  },
];

// Mock stats
export const mockStats = {
  activeCircles: 8,
  totalSaved: "24.8",
  nextPayout: "3.2",
  completedCircles: 12,
};
