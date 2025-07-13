import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Sparkles, Shield, Users, Building2, Zap, Globe, Target, Layers } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import gracieImage from 'figma:asset/65b821e30c2ed6096df34b0dcabfe95f8e252111.png';

interface LandingPageProps {
  onProceedToLogin: () => void;
}

export function LandingPage({ onProceedToLogin }: LandingPageProps) {
  return (
    <div className="landing-background">
      {/* Top Login Bar */}
      <div className="landing-login-header fixed top-0 left-0 right-0 z-20 mx-4 mt-4">
        <div className="max-w-4xl mx-auto p-4">
          <div className="text-center text-white">
            <p className="text-base mb-3 opacity-90">
              Do you work at Born Creators Group and have access to Gracie?
            </p>
            <Button
              onClick={onProceedToLogin}
              variant="outline"
              className="bg-transparent border-white/30 text-white hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              Login Here
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Hero Section */}
      <div className="landing-hero flex items-center justify-center min-h-screen px-4 pt-32 pb-16">
        <div className="max-w-6xl mx-auto text-center space-y-16">
          
          {/* Logo and Main Title */}
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-center mb-8">
              <div className="landing-logo h-24 w-24 md:h-32 md:w-32 rounded-3xl flex items-center justify-center">
                <ImageWithFallback 
                  src={gracieImage} 
                  alt="Gracie AI" 
                  className="h-16 w-16 md:h-24 md:w-24 object-contain"
                />
              </div>
            </div>
            
            <h1 className="landing-title text-6xl md:text-8xl lg:text-9xl font-medium tracking-tight animate-text-glow">
              Gracie AI
            </h1>
            
            <h2 className="landing-subtitle text-2xl md:text-3xl lg:text-4xl font-normal tracking-wide">
              Log in and Get Started with Gracie
            </h2>
          </div>

          {/* Main CTA Button */}
          <div className="animate-scale-in">
            <Button
              onClick={onProceedToLogin}
              size="lg"
              className="btn-landing h-16 px-12 text-xl font-medium shadow-glow-blue"
            >
              <Sparkles className="mr-3 h-6 w-6" />
              Get Started
              <ArrowRight className="ml-3 h-6 w-6" />
            </Button>
          </div>

          {/* Enhanced Description Section */}
          <div className="landing-description-enhanced max-w-5xl mx-auto animate-fade-in">
            <div className="description-content p-8 md:p-12 space-y-8">
              
              {/* Purpose Section */}
              <div className="description-section section-purpose">
                <div className="description-header">
                  <div className="description-icon icon-purpose"></div>
                  <Target className="h-5 w-5 text-blue-400" />
                  <h3 className="description-title">Purpose &amp; Vision</h3>
                </div>
                <p className="description-text">
                  Gracie AI is a custom-designed AI solution specifically developed for the Born Creators Group, 
                  a global collective of independent agencies. This bespoke AI serves as a central platform to 
                  enhance internal communication and operational efficiency across the worldwide team.
                </p>
              </div>

              <div className="description-divider"></div>

              {/* Function Section */}
              <div className="description-section section-function">
                <div className="description-header">
                  <div className="description-icon icon-function"></div>
                  <Layers className="h-5 w-5 text-orange-400" />
                  <h3 className="description-title">Core Functionality</h3>
                </div>
                <p className="description-text">
                  The primary function of Gracie AI is to provide employees with immediate and streamlined access 
                  to essential organisational information. This includes, but is not limited to, HR resources, 
                  access permissions, company policies, and operational procedures. By consolidating these critical 
                  details, Gracie AI simplifies information retrieval, fosters better collaboration, and ensures 
                  the global team remains connected and informed.
                </p>
              </div>

              {/* Key Benefits */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div className="space-y-3">
                    <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-lg mb-2">Instant Access</h4>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        Get immediate answers to your questions without waiting for responses
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="h-12 w-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto">
                      <Globe className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-lg mb-2">Global Connection</h4>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        Stay connected with teams across all Born Creators Group locations
                      </p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="h-12 w-12 bg-gradient-to-br from-lime-500 to-lime-600 rounded-xl flex items-center justify-center mx-auto">
                      <Shield className="h-6 w-6 text-black" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium text-lg mb-2">Secure &amp; Reliable</h4>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        Enterprise-grade security ensures your data remains protected
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="landing-features p-8 md:p-12 max-w-5xl mx-auto animate-fade-in">
            <h3 className="text-2xl md:text-3xl font-medium text-white mb-8">
              What Gracie AI Can Help You With
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="landing-feature-item p-6 rounded-xl border border-white/10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="h-10 w-10 bg-bcg-blue rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <h4 className="text-lg font-medium text-white">HR Resources</h4>
                </div>
                <p className="text-white leading-relaxed">
                  Access employee handbooks, benefits information, leave policies, and HR contact details instantly.
                </p>
              </div>
              
              <div className="landing-feature-item p-6 rounded-xl border border-white/10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="h-10 w-10 bg-bcg-orange rounded-lg flex items-center justify-center">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <h4 className="text-lg font-medium text-white">Access Permissions</h4>
                </div>
                <p className="text-white leading-relaxed">
                  Submit and track access requests for systems, applications, and resources across the organization.
                </p>
              </div>
              
              <div className="landing-feature-item p-6 rounded-xl border border-white/10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="h-10 w-10 bg-bcg-lime rounded-lg flex items-center justify-center text-black">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <h4 className="text-lg font-medium text-white">Company Policies</h4>
                </div>
                <p className="text-white leading-relaxed">
                  Find up-to-date company policies, procedures, and guidelines for all departments and locations.
                </p>
              </div>
              
              <div className="landing-feature-item p-6 rounded-xl border border-white/10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="h-10 w-10 bg-bcg-blue rounded-lg flex items-center justify-center">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <h4 className="text-lg font-medium text-white">Operational Procedures</h4>
                </div>
                <p className="text-white leading-relaxed">
                  Get step-by-step guidance on internal processes, workflows, and standard operating procedures.
                </p>
              </div>
              
              <div className="landing-feature-item p-6 rounded-xl border border-white/10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="h-10 w-10 bg-bcg-orange rounded-lg flex items-center justify-center">
                    <Globe className="h-5 w-5 text-white" />
                  </div>
                  <h4 className="text-lg font-medium text-white">Global Directory</h4>
                </div>
                <p className="text-white leading-relaxed">
                  Connect with colleagues worldwide through our comprehensive employee directory and contact system.
                </p>
              </div>
              
              <div className="landing-feature-item p-6 rounded-xl border border-white/10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="h-10 w-10 bg-bcg-lime rounded-lg flex items-center justify-center text-black">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h4 className="text-lg font-medium text-white">Instant Support</h4>
                </div>
                <p className="text-white leading-relaxed">
                  Get immediate answers to questions about processes, policies, and procedures 24/7.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="space-y-6 animate-fade-in">
            <div className="text-center">
              <p className="text-xl text-white mb-8">
                Ready to streamline your workflow with Gracie AI?
              </p>
              <Button
                onClick={onProceedToLogin}
                size="lg"
                className="btn-landing h-14 px-10 text-lg font-medium shadow-glow-blue"
              >
                <Shield className="mr-3 h-5 w-5" />
                Access Gracie Now
                <ArrowRight className="ml-3 h-5 w-5" />
              </Button>
            </div>
            
            <div className="text-center text-sm text-gray-400 max-w-2xl mx-auto">
              <p>
                Gracie AI is exclusively available to Born Creators Group employees. 
                Please use your company email address to access the system.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}