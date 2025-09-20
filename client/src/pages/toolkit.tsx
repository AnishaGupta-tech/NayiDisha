import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Utensils, GraduationCap, Briefcase, Handshake, PiggyBank, Users } from "lucide-react";
import ResourceCard from "@/components/resource-card";
import type { Resource } from "@shared/schema";

const iconMap = {
  "fas fa-utensils": Utensils,
  "fas fa-chalkboard-teacher": GraduationCap,
  "fas fa-briefcase": Briefcase,
  "fas fa-handshake": Handshake,
  "fas fa-piggy-bank": PiggyBank,
  "fas fa-user-friends": Users,
};

export default function Toolkit() {
  const { data: resources = [], isLoading } = useQuery<Resource[]>({
    queryKey: ["/api/resources"],
  });

  // Group resources by career type
  const resourcesByCareer = resources.reduce((acc, resource) => {
    if (!acc[resource.careerType]) {
      acc[resource.careerType] = [];
    }
    acc[resource.careerType].push(resource);
    return acc;
  }, {} as Record<string, Resource[]>);

  const careerTitles = {
    tiffin: "Tiffin Service Toolkit",
    tutoring: "Tutoring Toolkit", 
    general: "Business Basics",
  };

  const careerIcons = {
    tiffin: Utensils,
    tutoring: GraduationCap,
    general: Briefcase,
  };

  if (isLoading) {
    return (
      <div className="min-h-screen py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Upskilling & Toolkit</h2>
            <p className="text-muted-foreground text-lg">Resources to help you succeed in your chosen career</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="w-12 h-12 bg-muted rounded-lg mb-4"></div>
                  <div className="h-6 bg-muted rounded mb-4"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map((j) => (
                      <div key={j} className="h-16 bg-muted rounded-lg"></div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="py-16 bg-muted min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Upskilling & Toolkit</h2>
          <p className="text-muted-foreground text-lg">Resources to help you succeed in your chosen career</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {Object.entries(resourcesByCareer).map(([careerType, careerResources]) => {
            const IconComponent = careerIcons[careerType as keyof typeof careerIcons] || Briefcase;
            const title = careerTitles[careerType as keyof typeof careerTitles] || "Resources";
            
            return (
              <Card key={careerType} className="shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {careerResources.map((resource) => (
                      <ResourceCard key={resource.id} resource={resource} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* Future Placeholders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="opacity-60">
            <CardHeader>
              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center mb-4">
                <Handshake className="w-6 h-6 text-muted-foreground" />
              </div>
              <CardTitle className="text-lg">Employer Partnerships</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-4">Direct connections with local businesses</p>
              <Badge variant="secondary" className="text-xs">
                Coming Soon
              </Badge>
            </CardContent>
          </Card>
          
          <Card className="opacity-60">
            <CardHeader>
              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center mb-4">
                <PiggyBank className="w-6 h-6 text-muted-foreground" />
              </div>
              <CardTitle className="text-lg">Community Loans</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-4">Micro-finance for business setup</p>
              <Badge variant="secondary" className="text-xs">
                Coming Soon
              </Badge>
            </CardContent>
          </Card>
          
          <Card className="opacity-60">
            <CardHeader>
              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-muted-foreground" />
              </div>
              <CardTitle className="text-lg">Mentorship Directory</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-4">Connect with successful women entrepreneurs</p>
              <Badge variant="secondary" className="text-xs">
                Coming Soon
              </Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
