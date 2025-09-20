import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { IndianRupee, Clock, Home, Users, Wrench, Utensils, GraduationCap, Scissors } from "lucide-react";
import type { CareerSuggestion } from "@shared/schema";

interface CareerCardProps {
  career: CareerSuggestion;
}

const iconMap = {
  "fas fa-utensils": Utensils,
  "fas fa-chalkboard-teacher": GraduationCap,
  "fas fa-cut": Scissors,
};

const colorMap = {
  "fas fa-utensils": "bg-primary",
  "fas fa-chalkboard-teacher": "bg-secondary", 
  "fas fa-cut": "bg-accent",
};

export default function CareerCard({ career }: CareerCardProps) {
  const IconComponent = iconMap[career.icon as keyof typeof iconMap] || Utensils;
  const colorClass = colorMap[career.icon as keyof typeof colorMap] || "bg-primary";

  const handleGetStarted = () => {
    // Navigate to toolkit with specific career type
    window.location.href = `/toolkit?career=${career.careerType}`;
  };

  return (
    <Card className="card-hover" data-testid={`card-career-${career.id}`}>
      <CardContent className="p-6">
        <div className={`w-12 h-12 ${colorClass} bg-opacity-10 rounded-lg flex items-center justify-center mb-4`}>
          <IconComponent className={`text-xl ${colorClass.replace('bg-', 'text-')}`} />
        </div>
        <h4 className="text-lg font-semibold text-foreground mb-2" data-testid={`text-career-title-${career.id}`}>
          {career.title}
        </h4>
        <p className="text-muted-foreground mb-4 text-sm">{career.description}</p>
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-muted-foreground">
            <IndianRupee className="w-4 h-4 mr-2 text-accent" />
            {career.income}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="w-4 h-4 mr-2 text-accent" />
            {career.workHours}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Home className="w-4 h-4 mr-2 text-accent" />
            {career.requirements}
          </div>
        </div>
        <Button 
          className="w-full hover:bg-opacity-90 transition-all"
          onClick={handleGetStarted}
          data-testid={`button-get-started-${career.id}`}
        >
          Get Started
        </Button>
      </CardContent>
    </Card>
  );
}
