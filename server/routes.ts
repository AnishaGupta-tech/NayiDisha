import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertOpportunitySchema, insertCareerSuggestionSchema } from "@shared/schema";
import { generateCareerSuggestions } from "../client/src/lib/career-mappings.js";

export async function registerRoutes(app: Express): Promise<Server> {
  // User routes
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      
      // Generate career suggestions based on skills
      const suggestions = generateCareerSuggestions(userData.skills);
      for (const suggestion of suggestions) {
        await storage.createCareerSuggestion({
          userId: user.id,
          ...suggestion,
        });
      }
      
      res.json(user);
    } catch (error) {
      res.status(400).json({ error: "Invalid user data" });
    }
  });

  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  app.put("/api/users/:id", async (req, res) => {
    try {
      const userData = insertUserSchema.partial().parse(req.body);
      const user = await storage.updateUser(req.params.id, userData);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(400).json({ error: "Invalid user data" });
    }
  });

  // Career suggestion routes
  app.get("/api/users/:userId/career-suggestions", async (req, res) => {
    try {
      const suggestions = await storage.getCareerSuggestionsByUserId(req.params.userId);
      res.json(suggestions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch career suggestions" });
    }
  });

  // Opportunity routes
  app.get("/api/opportunities", async (req, res) => {
    try {
      const { type } = req.query;
      const opportunities = type 
        ? await storage.getOpportunitiesByType(type as string)
        : await storage.getOpportunities();
      res.json(opportunities);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch opportunities" });
    }
  });

  app.post("/api/opportunities", async (req, res) => {
    try {
      const opportunityData = insertOpportunitySchema.parse(req.body);
      const opportunity = await storage.createOpportunity(opportunityData);
      res.json(opportunity);
    } catch (error) {
      res.status(400).json({ error: "Invalid opportunity data" });
    }
  });

  // Resource routes
  app.get("/api/resources", async (req, res) => {
    try {
      const { careerType } = req.query;
      const resources = careerType 
        ? await storage.getResourcesByCareerType(careerType as string)
        : await storage.getAllResources();
      res.json(resources);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch resources" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
