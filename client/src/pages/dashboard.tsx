import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, IndianRupee, Clock, MessageCircle } from "lucide-react";
import CareerCard from "@/components/career-card";
import OpportunityCard from "@/components/opportunity-card";
import type { User, CareerSuggestion, Opportunity } from "@shared/schema";

// Mock data for nearby women (since this would typically come from a location service)
const nearbyWomen = [
  {
    id: "1",
    name: "Sunita Sharma",
    location: "Ward 12, Nearby",
    skills: "Cooking, Teaching",
    career: "Tiffin Service",
    status: "Active",
    avatar: "👩‍🍳",
  },
  {
    id: "2", 
    name: "Meera Patel",
    location: "Ward 8, 1.2km",
    skills: "Handicrafts, Sewing",
    career: "Tailoring",
    status: "Active",
    avatar: "👩‍🎨",
  },
  {
    id: "3",
    name: "Kavita Singh", 
    location: "Ward 15, 0.8km",
    skills: "Teaching, Computer",
    career: "Tutoring",
    status: "Active",
    avatar: "👩‍🏫",
  },
];

export default function Dashboard() {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    setUserId(storedUserId);
  }, []);

  const { data: user, isLoading: userLoading } = useQuery<User>({
    queryKey: ["/api/users", userId],
    enabled: !!userId,
  });

  const { data: careerSuggestions = [], isLoading: suggestionsLoading } = useQuery<CareerSuggestion[]>({
    queryKey: ["/api/users", userId, "career-suggestions"],
    enabled: !!userId,
  });

  const { data: opportunities = [], isLoading: opportunitiesLoading } = useQuery<Opportunity[]>({
    queryKey: ["/api/opportunities"],
  });

  if (userLoading || !userId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground mb-4">User profile not found.</p>
            <Button onClick={() => window.location.href = "/onboarding"}>
              Create Profile
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <section className="py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* User Welcome */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, <span className="text-primary" data-testid="text-user-name">{user.name}</span>!
          </h2>
          <p className="text-muted-foreground">Here are your personalized opportunities</p>
        </div>
        
        {/* Career Suggestions */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">Recommended Career Paths</h3>
          {suggestionsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-card rounded-xl shadow-lg p-6 animate-pulse">
                  <div className="w-12 h-12 bg-muted rounded-lg mb-4"></div>
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-3 bg-muted rounded mb-4"></div>
                  <div className="space-y-2 mb-4">
                    <div className="h-3 bg-muted rounded"></div>
                    <div className="h-3 bg-muted rounded"></div>
                  </div>
                  <div className="h-8 bg-muted rounded"></div>
                </div>
              ))}
            </div>
          ) : careerSuggestions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {careerSuggestions.map((career) => (
                <CareerCard key={career.id} career={career} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No career suggestions found.</p>
              <Button onClick={() => window.location.href = "/onboarding"}>
                Update Your Profile
              </Button>
            </div>
          )}
        </div>
        
        {/* Women Nearby & Verified Opportunities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">Women in Your Network</h3>
            <div className="space-y-4">
              {nearbyWomen.map((woman) => (
                <Card key={woman.id} className="card-hover">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center text-xl">
                        {woman.avatar}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground" data-testid={`text-woman-name-${woman.id}`}>
                          {woman.name}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {woman.location} • {woman.skills}
                        </p>
                        <div className="flex items-center mt-1">
                          <Badge variant="secondary" className="text-xs">
                            {woman.career}
                          </Badge>
                          <span className="text-xs text-muted-foreground ml-2">{woman.status}</span>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" data-testid={`button-message-${woman.id}`}>
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Verified Opportunities */}
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">Verified Opportunities</h3>
            {opportunitiesLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-4">
                      <div className="h-4 bg-muted rounded mb-2"></div>
                      <div className="h-3 bg-muted rounded mb-2"></div>
                      <div className="h-3 bg-muted rounded w-1/2"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : opportunities.length > 0 ? (
              <div className="space-y-4">
                {opportunities.map((opportunity) => (
                  <OpportunityCard key={opportunity.id} opportunity={opportunity} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No opportunities available at the moment.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
