import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Sparkles, Shield, Users, Building2, Zap, Globe, Target, Layers } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
// import gracieImage from 'figma:asset/65b821e30c2ed6096df34b0dcabfe95f8e252111.png';

interface LandingPageProps {
  onProceedToLogin: () => void;
}

export function LandingPage({ onProceedToLogin }: LandingPageProps) {
  return (
    <div className="landing-background">

    </div>
  );
}
