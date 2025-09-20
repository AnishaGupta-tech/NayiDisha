import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { User, GraduationCap, Star, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import SpeechInput from "@/components/speech-input";

const onboardingSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  education: z.string().min(1, "Please select your education level"),
  skills: z.string().min(10, "Please tell us more about your skills"),
  location: z.string().optional(),
});

type OnboardingForm = z.infer<typeof onboardingSchema>;

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const form = useForm<OnboardingForm>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      name: "",
      education: "",
      skills: "",
      location: "",
    },
  });

  const createUserMutation = useMutation({
    mutationFn: async (userData: OnboardingForm) => {
      const response = await apiRequest("POST", "/api/users", userData);
      return response.json();
    },
    onSuccess: (user) => {
      localStorage.setItem("userId", user.id);
      toast({
        title: "Profile Created Successfully!",
        description: "Welcome to NayiDisha. Let's explore your opportunities.",
      });
      setLocation("/dashboard");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create profile. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: OnboardingForm) => {
    createUserMutation.mutate(data);
  };

  const handleSpeechResult = (transcript: string) => {
    form.setValue("skills", transcript);
  };

  return (
    <section className="py-16 bg-muted min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Tell Us About Yourself</h2>
          <p className="text-muted-foreground text-lg">Help us understand your skills and create personalized opportunities</p>
        </div>
        
        <div className="bg-card rounded-2xl shadow-lg p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <User className="w-4 h-4 mr-2 text-primary" />
                        Your Name
                      </FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Enter your full name" 
                          {...field}
                          data-testid="input-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="education"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center">
                        <GraduationCap className="w-4 h-4 mr-2 text-primary" />
                        Education Level
                      </FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-education">
                            <SelectValue placeholder="Select your education level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="primary">Primary School (1-5)</SelectItem>
                          <SelectItem value="middle">Middle School (6-8)</SelectItem>
                          <SelectItem value="secondary">Secondary (9-10)</SelectItem>
                          <SelectItem value="higher-secondary">Higher Secondary (11-12)</SelectItem>
                          <SelectItem value="graduate">Graduate</SelectItem>
                          <SelectItem value="postgraduate">Post Graduate</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              {/* Skills Input */}
              <FormField
                control={form.control}
                name="skills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center">
                      <Star className="w-4 h-4 mr-2 text-primary" />
                      Tell us about your skills and interests
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Textarea 
                          placeholder="E.g., I like cooking, I studied till class 12, I can teach children, I'm good with handicrafts..."
                          className="min-h-[120px]"
                          {...field}
                          data-testid="textarea-skills"
                        />
                        <div className="absolute bottom-3 right-3">
                          <SpeechInput
                            onResult={handleSpeechResult}
                            data-testid="button-speech-input"
                          />
                        </div>
                      </div>
                    </FormControl>
                    <p className="text-sm text-muted-foreground mt-2">
                      💡 Click the microphone to speak your skills, or type them in
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {/* Location */}
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-primary" />
                      Your Location (Optional)
                    </FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="City, Area" 
                        {...field}
                        data-testid="input-location"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="flex justify-center pt-4">
                <Button 
                  type="submit" 
                  disabled={createUserMutation.isPending}
                  className="px-8 py-3"
                  data-testid="button-create-profile"
                >
                  {createUserMutation.isPending ? (
                    "Creating Profile..."
                  ) : (
                    <>
                      <ArrowRight className="w-4 h-4 mr-2" />
                      Create My Profile
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
