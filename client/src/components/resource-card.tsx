import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Download, Video, FileText, Calculator, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Resource } from "@shared/schema";

interface ResourceCardProps {
  resource: Resource;
}

const iconMap = {
  "fas fa-video": Video,
  "fas fa-file-download": Download,
  "fas fa-store": ExternalLink,
  "fas fa-calculator": Calculator,
  "fas fa-users": ExternalLink,
  "fas fa-rupee-sign": FileText,
  "fas fa-chart-line": Calculator,
  "fas fa-phone": Phone,
};

const colorMap = {
  video: "text-primary",
  download: "text-secondary",
  guide: "text-accent",
  tool: "text-primary",
};

export default function ResourceCard({ resource }: ResourceCardProps) {
  const { toast } = useToast();
  const IconComponent = iconMap[resource.icon as keyof typeof iconMap] || FileText;
  const colorClass = colorMap[resource.type as keyof typeof colorMap] || "text-primary";

  const handleResourceClick = () => {
    if (resource.type === "download") {
      toast({
        title: "Download Started",
        description: `${resource.title} is being downloaded.`,
      });
    } else if (resource.type === "video" && resource.url) {
      window.open(resource.url, "_blank");
    } else if (resource.type === "guide" && resource.url) {
      window.open(resource.url, "_blank");
    } else {
      toast({
        title: "Resource Accessed",
        description: `${resource.title} is now available.`,
      });
    }
  };

  const getButtonText = () => {
    switch (resource.type) {
      case "video": return "Watch";
      case "download": return "Download";
      case "guide": return "Start";
      case "tool": return "Use";
      default: return "View";
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow" data-testid={`card-resource-${resource.id}`}>
      <CardContent className="p-3 bg-muted rounded-lg">
        <div className="flex items-center space-x-3">
          <IconComponent className={`w-4 h-4 ${colorClass}`} />
          <div className="flex-1">
            <h4 className="font-medium text-foreground text-sm" data-testid={`text-resource-title-${resource.id}`}>
              {resource.title}
            </h4>
            <p className="text-xs text-muted-foreground">{resource.description}</p>
          </div>
          <Button 
            size="sm" 
            variant="ghost"
            className={`text-xs hover:text-opacity-80 ${colorClass}`}
            onClick={handleResourceClick}
            data-testid={`button-resource-${resource.id}`}
          >
            {getButtonText()}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
