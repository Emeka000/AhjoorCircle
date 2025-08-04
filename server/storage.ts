import { 
  type User, 
  type InsertUser, 
  type Circle, 
  type InsertCircle,
  type CircleMember,
  type InsertCircleMember,
  type Contribution,
  type InsertContribution,
  type Payout,
  type InsertPayout,
  type CircleWithMembers,
  type UserStats
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByAddress(address: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Circles
  getCircle(id: string): Promise<Circle | undefined>;
  getCircleWithMembers(id: string, userId?: string): Promise<CircleWithMembers | undefined>;
  getUserCircles(userId: string): Promise<CircleWithMembers[]>;
  getPublicCircles(): Promise<CircleWithMembers[]>;
  createCircle(circle: InsertCircle): Promise<Circle>;
  updateCircle(id: string, updates: Partial<Circle>): Promise<Circle | undefined>;
  
  // Circle Members
  joinCircle(member: InsertCircleMember): Promise<CircleMember>;
  getCircleMembers(circleId: string): Promise<(CircleMember & { user: User })[]>;
  
  // Contributions
  addContribution(contribution: InsertContribution): Promise<Contribution>;
  getCircleContributions(circleId: string): Promise<Contribution[]>;
  
  // Payouts
  createPayout(payout: InsertPayout): Promise<Payout>;
  getCirclePayouts(circleId: string): Promise<Payout[]>;
  
  // Stats
  getUserStats(userId: string): Promise<UserStats>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private circles: Map<string, Circle> = new Map();
  private circleMembers: Map<string, CircleMember> = new Map();
  private contributions: Map<string, Contribution> = new Map();
  private payouts: Map<string, Payout> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Create mock user with Starknet address
    const user: User = {
      id: "user1",
      address: "0x02cdAb749380950e7a7c0deFf5ea8eDD716fEb3a2952aDd4E5659655077B8510",
      username: "StableSaver",
      balance: "5000.00",
      createdAt: new Date(),
    };
    this.users.set(user.id, user);

    // Create mock circles with USDC amounts
    const circle1: Circle = {
      id: "circle1",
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
      creatorId: user.id,
      createdAt: new Date(),
      nextPayoutDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    };

    const circle2: Circle = {
      id: "circle2",
      name: "Cairo Developers USDT",
      description: "Weekly stablecoin savings for Cairo smart contract developers",
      contributionAmount: "200.00",
      currency: "USDT",
      frequency: "weekly",
      maxMembers: 12,
      currentMembers: 12,
      currentRound: 7,
      totalRounds: 12,
      isActive: true,
      isPublic: true,
      creatorId: user.id,
      createdAt: new Date(),
      nextPayoutDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // tomorrow
    };

    this.circles.set(circle1.id, circle1);
    this.circles.set(circle2.id, circle2);

    // Add user as member to both circles
    const member1: CircleMember = {
      id: "member1",
      circleId: circle1.id,
      userId: user.id,
      position: 1,
      hasReceived: false,
      joinedAt: new Date(),
    };

    const member2: CircleMember = {
      id: "member2",
      circleId: circle2.id,
      userId: user.id,
      position: 7,
      hasReceived: false,
      joinedAt: new Date(),
    };

    this.circleMembers.set(member1.id, member1);
    this.circleMembers.set(member2.id, member2);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByAddress(address: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.address === address);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = {
      ...insertUser,
      id: randomUUID(),
      username: insertUser.username || null,
      balance: insertUser.balance || null,
      createdAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  async getCircle(id: string): Promise<Circle | undefined> {
    return this.circles.get(id);
  }

  async getCircleWithMembers(id: string, userId?: string): Promise<CircleWithMembers | undefined> {
    const circle = this.circles.get(id);
    if (!circle) return undefined;

    const creator = this.users.get(circle.creatorId);
    if (!creator) return undefined;

    const members = Array.from(this.circleMembers.values())
      .filter(member => member.circleId === id)
      .map(member => ({
        ...member,
        user: this.users.get(member.userId)!
      }))
      .filter(member => member.user);

    const userMember = userId ? members.find(member => member.userId === userId) : undefined;
    const progress = ((circle.currentRound || 1) / (circle.totalRounds || 1)) * 100;
    const nextPayoutDays = circle.nextPayoutDate ? 
      Math.ceil((circle.nextPayoutDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : 0;

    return {
      ...circle,
      creator,
      members,
      userMember,
      progress,
      nextPayoutDays,
    };
  }

  async getUserCircles(userId: string): Promise<CircleWithMembers[]> {
    const userMemberships = Array.from(this.circleMembers.values())
      .filter(member => member.userId === userId);

    const circles: CircleWithMembers[] = [];
    for (const membership of userMemberships) {
      const circleWithMembers = await this.getCircleWithMembers(membership.circleId, userId);
      if (circleWithMembers) {
        circles.push(circleWithMembers);
      }
    }

    return circles;
  }

  async getPublicCircles(): Promise<CircleWithMembers[]> {
    const publicCircles = Array.from(this.circles.values())
      .filter(circle => circle.isPublic && (circle.currentMembers || 0) < circle.maxMembers);

    const circles: CircleWithMembers[] = [];
    for (const circle of publicCircles) {
      const circleWithMembers = await this.getCircleWithMembers(circle.id);
      if (circleWithMembers) {
        circles.push(circleWithMembers);
      }
    }

    return circles;
  }

  async createCircle(insertCircle: InsertCircle): Promise<Circle> {
    const circle: Circle = {
      ...insertCircle,
      id: randomUUID(),
      description: insertCircle.description || null,
      currentMembers: 1,
      currentRound: 1,
      totalRounds: insertCircle.totalRounds || insertCircle.maxMembers,
      isActive: insertCircle.isActive ?? true,
      isPublic: insertCircle.isPublic ?? true,
      createdAt: new Date(),
      nextPayoutDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    };

    this.circles.set(circle.id, circle);

    // Add creator as first member
    const creatorMember: CircleMember = {
      id: randomUUID(),
      circleId: circle.id,
      userId: circle.creatorId,
      position: 1,
      hasReceived: false,
      joinedAt: new Date(),
    };

    this.circleMembers.set(creatorMember.id, creatorMember);
    return circle;
  }

  async updateCircle(id: string, updates: Partial<Circle>): Promise<Circle | undefined> {
    const circle = this.circles.get(id);
    if (!circle) return undefined;

    const updatedCircle = { ...circle, ...updates };
    this.circles.set(id, updatedCircle);
    return updatedCircle;
  }

  async joinCircle(insertMember: InsertCircleMember): Promise<CircleMember> {
    const circle = this.circles.get(insertMember.circleId);
    if (!circle) throw new Error("Circle not found");

    const existingMembers = Array.from(this.circleMembers.values())
      .filter(member => member.circleId === insertMember.circleId);

    const member: CircleMember = {
      ...insertMember,
      id: randomUUID(),
      position: existingMembers.length + 1,
      hasReceived: insertMember.hasReceived ?? false,
      joinedAt: new Date(),
    };

    this.circleMembers.set(member.id, member);

    // Update circle member count
    circle.currentMembers = existingMembers.length + 1;
    this.circles.set(circle.id, circle);

    return member;
  }

  async getCircleMembers(circleId: string): Promise<(CircleMember & { user: User })[]> {
    return Array.from(this.circleMembers.values())
      .filter(member => member.circleId === circleId)
      .map(member => ({
        ...member,
        user: this.users.get(member.userId)!
      }))
      .filter(member => member.user);
  }

  async addContribution(insertContribution: InsertContribution): Promise<Contribution> {
    const contribution: Contribution = {
      ...insertContribution,
      id: randomUUID(),
      transactionHash: insertContribution.transactionHash || null,
      createdAt: new Date(),
    };

    this.contributions.set(contribution.id, contribution);
    return contribution;
  }

  async getCircleContributions(circleId: string): Promise<Contribution[]> {
    return Array.from(this.contributions.values())
      .filter(contribution => contribution.circleId === circleId);
  }

  async createPayout(insertPayout: InsertPayout): Promise<Payout> {
    const payout: Payout = {
      ...insertPayout,
      id: randomUUID(),
      transactionHash: insertPayout.transactionHash || null,
      createdAt: new Date(),
    };

    this.payouts.set(payout.id, payout);
    return payout;
  }

  async getCirclePayouts(circleId: string): Promise<Payout[]> {
    return Array.from(this.payouts.values())
      .filter(payout => payout.circleId === circleId);
  }

  async getUserStats(userId: string): Promise<UserStats> {
    const userCircles = await this.getUserCircles(userId);
    const activeCircles = userCircles.filter(circle => circle.isActive).length;
    
    const totalSaved = userCircles
      .reduce((sum, circle) => sum + parseFloat(circle.contributionAmount) * (circle.currentRound || 1), 0)
      .toFixed(2);

    const nextPayout = userCircles
      .filter(circle => circle.userMember?.position === (circle.currentRound || 1) + 1)
      .reduce((sum, circle) => sum + parseFloat(circle.contributionAmount) * (circle.currentMembers || 1), 0)
      .toFixed(2);

    const completedCircles = userCircles.filter(circle => !circle.isActive).length;

    return {
      activeCircles,
      totalSaved,
      nextPayout,
      completedCircles,
    };
  }
}

export const storage = new MemStorage();
