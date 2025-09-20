import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, IndianRupee, CheckCircle } from "lucide-react";
import OpportunityCard from "@/components/opportunity-card";
import type { Opportunity } from "@shared/schema";

export default function Opportunities() {
  const { data: opportunities = [], isLoading, error } = useQuery<Opportunity[]>({
    queryKey: ["/api/opportunities"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Available Opportunities</h2>
            <p className="text-muted-foreground text-lg">Verified income opportunities in your area</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-3 bg-muted rounded w-3/4"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="h-3 bg-muted rounded"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                    <div className="h-8 bg-muted rounded mt-4"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <p className="text-destructive mb-4">Failed to load opportunities</p>
            <Button onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Available Opportunities</h2>
          <p className="text-muted-foreground text-lg">Verified income opportunities in your area</p>
        </div>
        
        {opportunities.length === 0 ? (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-foreground mb-4">No Opportunities Available</h3>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              We're working to bring you more verified opportunities. Check back soon or complete your profile to get personalized suggestions.
            </p>
            <Button onClick={() => window.location.href = "/profile"}>
              Update Profile
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {opportunities.map((opportunity) => (
                <OpportunityCard key={opportunity.id} opportunity={opportunity} showApplyButton />
              ))}
            </div>

            {/* Additional Information */}
            <Card className="bg-primary bg-opacity-5 border-primary border-opacity-20">
              <CardHeader>
                <CardTitle className="flex items-center text-primary">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  All Opportunities are Verified
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                  <div>
                    <h4 className="font-semibold mb-2">Background Checked</h4>
                    <p className="text-muted-foreground">All employers and opportunities are verified for safety and legitimacy.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Fair Payment</h4>
                    <p className="text-muted-foreground">Guaranteed fair wages and timely payments for all opportunities.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Local Support</h4>
                    <p className="text-muted-foreground">Opportunities are close to your location for easy commute.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
