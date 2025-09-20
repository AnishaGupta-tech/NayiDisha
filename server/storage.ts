import { type User, type InsertUser, type Opportunity, type InsertOpportunity, type CareerSuggestion, type InsertCareerSuggestion, type Resource, type InsertResource } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByName(name: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User | undefined>;

  // Opportunity operations
  getOpportunities(): Promise<Opportunity[]>;
  getOpportunitiesByType(type: string): Promise<Opportunity[]>;
  createOpportunity(opportunity: InsertOpportunity): Promise<Opportunity>;

  // Career suggestion operations
  getCareerSuggestionsByUserId(userId: string): Promise<CareerSuggestion[]>;
  createCareerSuggestion(suggestion: InsertCareerSuggestion): Promise<CareerSuggestion>;

  // Resource operations
  getResourcesByCareerType(careerType: string): Promise<Resource[]>;
  getAllResources(): Promise<Resource[]>;
  createResource(resource: InsertResource): Promise<Resource>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private opportunities: Map<string, Opportunity>;
  private careerSuggestions: Map<string, CareerSuggestion>;
  private resources: Map<string, Resource>;

  constructor() {
    this.users = new Map();
    this.opportunities = new Map();
    this.careerSuggestions = new Map();
    this.resources = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize with mock opportunities
    const mockOpportunities: Opportunity[] = [
      {
        id: "1",
        title: "Bulk Tiffin Order",
        description: "Local office needs daily lunch service",
        type: "tiffin",
        location: "0.5km away",
        payment: "₹2,500/week",
        distance: "0.5km",
        isVerified: 1,
        createdAt: new Date(),
      },
      {
        id: "2",
        title: "Fabric Shop Partnership",
        description: "Tailor needed for alteration services",
        type: "tailoring",
        location: "1km away",
        payment: "Commission based",
        distance: "1km",
        isVerified: 1,
        createdAt: new Date(),
      },
      {
        id: "3",
        title: "Home Tutoring Request",
        description: "Class 8 student needs math & science help",
        type: "tutoring",
        location: "0.3km away",
        payment: "₹3,000/month",
        distance: "0.3km",
        isVerified: 1,
        createdAt: new Date(),
      },
    ];

    mockOpportunities.forEach(opp => this.opportunities.set(opp.id, opp));

    // Initialize with resources
    const mockResources: Resource[] = [
      // Tiffin Service Resources
      {
        id: "1",
        careerType: "tiffin",
        title: "Video Tutorials",
        description: "Learn food safety & packaging",
        type: "video",
        url: "https://youtube.com/watch?v=example",
        icon: "fas fa-video",
      },
      {
        id: "2",
        careerType: "tiffin",
        title: "Menu Template",
        description: "Professional menu design",
        type: "download",
        url: "/templates/menu-template.pdf",
        icon: "fas fa-file-download",
      },
      {
        id: "3",
        careerType: "tiffin",
        title: "Google Business Setup",
        description: "Step-by-step guide",
        type: "guide",
        url: "https://business.google.com",
        icon: "fas fa-store",
      },
      // Tutoring Resources
      {
        id: "4",
        careerType: "tutoring",
        title: "Teaching Methods",
        description: "Effective tutoring techniques",
        type: "video",
        url: "https://youtube.com/watch?v=teaching",
        icon: "fas fa-video",
      },
      {
        id: "5",
        careerType: "tutoring",
        title: "Lesson Plans",
        description: "Ready-to-use templates",
        type: "download",
        url: "/templates/lesson-plans.pdf",
        icon: "fas fa-file-download",
      },
      // General Business Resources
      {
        id: "6",
        careerType: "general",
        title: "Marketing Basics",
        description: "WhatsApp & social media",
        type: "video",
        url: "https://youtube.com/watch?v=marketing",
        icon: "fas fa-video",
      },
    ];

    mockResources.forEach(resource => this.resources.set(resource.id, resource));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByName(name: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.name === name);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      location: insertUser.location || null,
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updateData: Partial<InsertUser>): Promise<User | undefined> {
    const existing = this.users.get(id);
    if (!existing) return undefined;
    
    const updated: User = { ...existing, ...updateData };
    this.users.set(id, updated);
    return updated;
  }

  async getOpportunities(): Promise<Opportunity[]> {
    return Array.from(this.opportunities.values());
  }

  async getOpportunitiesByType(type: string): Promise<Opportunity[]> {
    return Array.from(this.opportunities.values()).filter(opp => opp.type === type);
  }

  async createOpportunity(insertOpportunity: InsertOpportunity): Promise<Opportunity> {
    const id = randomUUID();
    const opportunity: Opportunity = { 
      ...insertOpportunity, 
      id, 
      isVerified: insertOpportunity.isVerified || null,
      createdAt: new Date() 
    };
    this.opportunities.set(id, opportunity);
    return opportunity;
  }

  async getCareerSuggestionsByUserId(userId: string): Promise<CareerSuggestion[]> {
    return Array.from(this.careerSuggestions.values()).filter(suggestion => suggestion.userId === userId);
  }

  async createCareerSuggestion(insertSuggestion: InsertCareerSuggestion): Promise<CareerSuggestion> {
    const id = randomUUID();
    const suggestion: CareerSuggestion = { 
      ...insertSuggestion, 
      id, 
      userId: insertSuggestion.userId || null,
      createdAt: new Date() 
    };
    this.careerSuggestions.set(id, suggestion);
    return suggestion;
  }

  async getResourcesByCareerType(careerType: string): Promise<Resource[]> {
    return Array.from(this.resources.values()).filter(resource => resource.careerType === careerType);
  }

  async getAllResources(): Promise<Resource[]> {
    return Array.from(this.resources.values());
  }

  async createResource(insertResource: InsertResource): Promise<Resource> {
    const id = randomUUID();
    const resource: Resource = { 
      ...insertResource, 
      id, 
      url: insertResource.url || null 
    };
    this.resources.set(id, resource);
    return resource;
  }
}

export const storage = new MemStorage();
