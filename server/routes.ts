import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCircleSchema, insertCircleMemberSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get user by address (simulate wallet connection)
  app.get("/api/user/:address", async (req, res) => {
    try {
      const { address } = req.params;
      let user = await storage.getUserByAddress(address);
      
      if (!user) {
        user = await storage.createUser({
          address,
          username: `StarknetUser_${address.slice(-4)}`,
          balance: "1250.75",
        });
      }
      
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to get user" });
    }
  });

  // Get user stats
  app.get("/api/user/:userId/stats", async (req, res) => {
    try {
      const { userId } = req.params;
      const stats = await storage.getUserStats(userId);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to get user stats" });
    }
  });

  // Get user's circles
  app.get("/api/user/:userId/circles", async (req, res) => {
    try {
      const { userId } = req.params;
      const circles = await storage.getUserCircles(userId);
      res.json(circles);
    } catch (error) {
      res.status(500).json({ message: "Failed to get user circles" });
    }
  });

  // Get public circles (trending)
  app.get("/api/circles/public", async (req, res) => {
    try {
      const circles = await storage.getPublicCircles();
      res.json(circles);
    } catch (error) {
      res.status(500).json({ message: "Failed to get public circles" });
    }
  });

  // Get circle details
  app.get("/api/circle/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { userId } = req.query;
      const circle = await storage.getCircleWithMembers(id, userId as string);
      
      if (!circle) {
        return res.status(404).json({ message: "Circle not found" });
      }
      
      res.json(circle);
    } catch (error) {
      res.status(500).json({ message: "Failed to get circle" });
    }
  });

  // Create new circle
  app.post("/api/circles", async (req, res) => {
    try {
      const circleData = insertCircleSchema.parse(req.body);
      const circle = await storage.createCircle(circleData);
      res.status(201).json(circle);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid circle data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create circle" });
    }
  });

  // Join circle
  app.post("/api/circle/:id/join", async (req, res) => {
    try {
      const { id } = req.params;
      const { userId } = req.body;
      
      const memberData = insertCircleMemberSchema.parse({
        circleId: id,
        userId,
        hasReceived: false,
      });
      
      const member = await storage.joinCircle(memberData);
      res.status(201).json(member);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid member data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to join circle" });
    }
  });

  // Make contribution
  app.post("/api/circle/:id/contribute", async (req, res) => {
    try {
      const { id } = req.params;
      const { userId, amount, round, transactionHash } = req.body;
      
      const contribution = await storage.addContribution({
        circleId: id,
        userId,
        amount,
        round,
        transactionHash,
      });
      
      res.status(201).json(contribution);
    } catch (error) {
      res.status(500).json({ message: "Failed to add contribution" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
