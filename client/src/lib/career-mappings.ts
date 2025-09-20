import type { InsertCareerSuggestion } from "@shared/schema";

interface CareerMapping {
  keywords: string[];
  careers: Omit<InsertCareerSuggestion, "userId">[];
}

const careerMappings: CareerMapping[] = [
  {
    keywords: ["cooking", "cook", "food", "kitchen", "recipe", "meal", "tiffin"],
    careers: [
      {
        careerType: "tiffin",
        title: "Tiffin Service",
        description: "Based on your cooking skills",
        income: "₹15,000-30,000/month",
        workHours: "4-6 hours/day",
        requirements: "Work from home",
        icon: "fas fa-utensils",
      },
      {
        careerType: "catering",
        title: "Catering Services",
        description: "Provide food for events",
        income: "₹20,000-50,000/month",
        workHours: "Flexible hours",
        requirements: "Basic equipment needed",
        icon: "fas fa-utensils",
      },
    ],
  },
  {
    keywords: ["teaching", "teach", "tutor", "education", "student", "class", "study"],
    careers: [
      {
        careerType: "tutoring",
        title: "Home Tutoring",
        description: "Based on your education background",
        income: "₹8,000-20,000/month",
        workHours: "2-4 hours/day",
        requirements: "High demand",
        icon: "fas fa-chalkboard-teacher",
      },
    ],
  },
  {
    keywords: ["sewing", "tailoring", "cloth", "fabric", "stitch", "alter", "dress"],
    careers: [
      {
        careerType: "tailoring",
        title: "Tailoring Services",
        description: "Explore this growing opportunity",
        income: "₹12,000-25,000/month",
        workHours: "Flexible hours",
        requirements: "Basic setup required",
        icon: "fas fa-cut",
      },
    ],
  },
  {
    keywords: ["handicraft", "art", "craft", "creative", "handmade", "design"],
    careers: [
      {
        careerType: "handicrafts",
        title: "Handicraft Business",
        description: "Turn creativity into income",
        income: "₹10,000-25,000/month",
        workHours: "Flexible hours",
        requirements: "Work from home",
        icon: "fas fa-palette",
      },
    ],
  },
];

export function generateCareerSuggestions(skills: string): Omit<InsertCareerSuggestion, "userId">[] {
  const skillsLower = skills.toLowerCase();
  const suggestions: Omit<InsertCareerSuggestion, "userId">[] = [];
  
  // Find matching careers based on keywords
  for (const mapping of careerMappings) {
    const hasMatchingKeyword = mapping.keywords.some(keyword => 
      skillsLower.includes(keyword)
    );
    
    if (hasMatchingKeyword) {
      suggestions.push(...mapping.careers);
    }
  }
  
  // If no specific matches found, provide general suggestions based on education level
  if (suggestions.length === 0) {
    suggestions.push(
      {
        careerType: "general",
        title: "Small Business",
        description: "Start your own business",
        income: "₹8,000-25,000/month",
        workHours: "Flexible hours",
        requirements: "Basic training provided",
        icon: "fas fa-briefcase",
      },
      {
        careerType: "tutoring",
        title: "Home Tutoring",
        description: "Share your knowledge",
        income: "₹8,000-20,000/month", 
        workHours: "2-4 hours/day",
        requirements: "Based on your education",
        icon: "fas fa-chalkboard-teacher",
      }
    );
  }
  
  // Limit to 3 suggestions maximum
  return suggestions.slice(0, 3);
}

export { careerMappings };
