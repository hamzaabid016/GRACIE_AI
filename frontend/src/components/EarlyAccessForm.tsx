
import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";

// Define the form schema with validation
const formSchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  companyName: z.string().min(1, { message: "Company name is required." }),
  industrySector: z.string().min(1, { message: "Please select an industry." }),
  employeeCount: z.string().min(1, { message: "Please select company size." }),
  interestedAgents: z.array(z.string()).optional(),
  message: z.string().optional(),
  privacyPolicy: z.boolean().refine(value => value === true, {
    message: "You must agree to the privacy policy.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

const EarlyAccessForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Initialize the form
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      companyName: "",
      industrySector: "",
      employeeCount: "",
      interestedAgents: [],
      message: "",
      privacyPolicy: false,
    },
  });

  // Handle form submission
  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      // This will be replaced with actual database connection code when ready
      console.log("Form data to be saved:", data);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show success message
      toast.success("Thank you for your interest! We'll be in touch soon.");
      form.reset();
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("There was a problem submitting your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Agent options for the form
  const agentOptions = [
    { id: "magi", label: "Magi AI - Advertising Expert" },
    { id: "ben", label: "Ben AI - Scheduling Coordinator" },
    { id: "ali", label: "Ali AI - Customer Engagement" },
    { id: "eva", label: "Eva AI - Social Media Strategist" },
    { id: "kat", label: "Kat AI - Content Creator" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name Field */}
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Full Name</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Enter your full name" 
                      className="bg-[#0f1118] border-[#1eb0ff]/20 text-white placeholder:text-gray-400 focus-visible:ring-[#1eb0ff]/40" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Email Field */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Email Address</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="you@company.com" 
                      className="bg-[#0f1118] border-[#1eb0ff]/20 text-white placeholder:text-gray-400 focus-visible:ring-[#1eb0ff]/40" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Company Name Field */}
            <FormField
              control={form.control}
              name="companyName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Company Name</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Your company name" 
                      className="bg-[#0f1118] border-[#1eb0ff]/20 text-white placeholder:text-gray-400 focus-visible:ring-[#1eb0ff]/40" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Industry/Sector Field */}
            <FormField
              control={form.control}
              name="industrySector"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Industry/Sector</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-[#0f1118] border-[#1eb0ff]/20 text-white focus:ring-[#1eb0ff]/40">
                        <SelectValue placeholder="Select your industry" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-[#0a0b14] border-[#1eb0ff]/20 text-white">
                      <SelectItem value="technology">Technology</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="retail">Retail</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="manufacturing">Manufacturing</SelectItem>
                      <SelectItem value="media">Media & Entertainment</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Number of Employees Field */}
            <FormField
              control={form.control}
              name="employeeCount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Number of Employees</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-[#0f1118] border-[#1eb0ff]/20 text-white focus:ring-[#1eb0ff]/40">
                        <SelectValue placeholder="Select company size" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-[#0a0b14] border-[#1eb0ff]/20 text-white">
                      <SelectItem value="1-10">1-10</SelectItem>
                      <SelectItem value="11-50">11-50</SelectItem>
                      <SelectItem value="51-200">51-200</SelectItem>
                      <SelectItem value="201-500">201-500</SelectItem>
                      <SelectItem value="501-1000">501-1000</SelectItem>
                      <SelectItem value="1000+">1000+</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Interested AI Agents Field - Spans full width */}
            <div className="col-span-1 md:col-span-2">
              <FormField
                control={form.control}
                name="interestedAgents"
                render={() => (
                  <FormItem>
                    <FormLabel className="text-white">Interested AI Agents</FormLabel>
                    <div className="bg-[#0f1118] border border-[#1eb0ff]/20 rounded-md p-3">
                      {agentOptions.map((agent) => (
                        <div key={agent.id} className="flex items-center space-x-2 my-2">
                          <Checkbox 
                            id={agent.id} 
                            className="border-[#1eb0ff]/30 data-[state=checked]:bg-[#1eb0ff] data-[state=checked]:border-[#1eb0ff]"
                            onCheckedChange={(checked) => {
                              const currentValues = form.getValues().interestedAgents || [];
                              if (checked) {
                                form.setValue("interestedAgents", [...currentValues, agent.id]);
                              } else {
                                form.setValue(
                                  "interestedAgents",
                                  currentValues.filter((value) => value !== agent.id)
                                );
                              }
                            }}
                          />
                          <label
                            htmlFor={agent.id}
                            className="text-sm font-medium leading-none text-white peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                          >
                            {agent.label}
                          </label>
                        </div>
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Message Field - Spans full width */}
            <div className="col-span-1 md:col-span-2">
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white">Message (Optional)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Tell us about your specific needs or questions" 
                        className="bg-[#0f1118] border-[#1eb0ff]/20 text-white placeholder:text-gray-400 min-h-[100px] focus-visible:ring-[#1eb0ff]/40" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Privacy Policy Checkbox */}
            <div className="col-span-1 md:col-span-2">
              <FormField
                control={form.control}
                name="privacyPolicy"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="border-[#1eb0ff]/30 data-[state=checked]:bg-[#1eb0ff] data-[state=checked]:border-[#1eb0ff]"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-white text-sm">
                        I agree to the processing of my data as described in the privacy policy
                      </FormLabel>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-[#1eb0ff] text-[#0a0d12] hover:bg-[#1eb0ff]/90 px-8 py-6 text-lg font-semibold relative overflow-hidden"
              variant="shimmer"
            >
              {isSubmitting ? "Submitting..." : "Request Early Access"}
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer -translate-x-full"></span>
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default EarlyAccessForm;
