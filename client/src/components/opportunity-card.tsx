import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, IndianRupee, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Opportunity } from "@shared/schema";

interface OpportunityCardProps {
  opportunity: Opportunity;
  showApplyButton?: boolean;
}

const borderColorMap = {
  tiffin: "border-l-primary",
  tutoring: "border-l-secondary",
  tailoring: "border-l-accent",
};

export default function OpportunityCard({ opportunity, showApplyButton = false }: OpportunityCardProps) {
  const { toast } = useToast();
  const borderColor = borderColorMap[opportunity.type as keyof typeof borderColorMap] || "border-l-primary";

  const handleApply = () => {
    toast({
      title: "Application Submitted!",
      description: "Your application has been sent. You'll hear back within 24 hours.",
    });
  };

  return (
    <Card className={`shadow-md border-l-4 ${borderColor}`} data-testid={`card-opportunity-${opportunity.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h4 className="font-semibold text-foreground mb-1" data-testid={`text-opportunity-title-${opportunity.id}`}>
              {opportunity.title}
            </h4>
            <p className="text-sm text-muted-foreground mb-2">{opportunity.description}</p>
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <span className="flex items-center">
                <MapPin className="w-3 h-3 mr-1" />
                {opportunity.distance}
              </span>
              <span className="flex items-center">
                <IndianRupee className="w-3 h-3 mr-1" />
                {opportunity.payment}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end">
            {opportunity.isVerified && (
              <Badge variant="secondary" className="text-xs bg-accent bg-opacity-10 text-accent mb-2">
                <CheckCircle className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            )}
            {showApplyButton && (
              <Button 
                size="sm" 
                variant="outline"
                onClick={handleApply}
                data-testid={`button-apply-${opportunity.id}`}
              >
                Apply
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
