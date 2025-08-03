import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Mail, CheckCircle, AlertCircle, Sparkles, Lock, Shield } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
// import gracieImage from 'figma:asset/65b821e30c2ed6096df34b0dcabfe95f8e252111.png';

interface AuthenticationScreenProps {
  onAuthenticate: (email: string) => void;
}

export function AuthenticationScreen({ onAuthenticate }: AuthenticationScreenProps) {
  const [email, setEmail] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'email' | 'verifying' | 'success'>('email');

  // Mock email validation - in real implementation, this would verify against company domain
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValidFormat = emailRegex.test(email);

    // Check if it's a company email (for demo, accept any valid email)
    // In real implementation: check against company domain or employee directory
    return isValidFormat;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid company email address');
      return;
    }

    setIsValidating(true);
    setStep('verifying');

    // Simulate email verification process
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onAuthenticate(email);
      }, 1000);
    }, 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isValidating) {
      handleSubmit(e);
    }
  };

  return (
    <div className="min-h-screen auth-background-enhanced flex items-center justify-center p-4 relative">
      <div className="w-full max-w-lg space-y-8 relative z-10">
        {/* Enhanced Header */}
        <div className="text-center space-y-6 animate-fade-in">
          <div className="flex items-center justify-center space-x-4">
            {step === "email" &&
            <div className=" flex items-center justify-center ">
              <ImageWithFallback
                src={"/gracie-logo.png"}
                alt="GRACIE AI"
                width={110}
                height={110}
                className="object-contain"
              />
            </div>
            }
            <div className="text-left">
              <h1 className="font-medium  tracking-tight auth-gracie-gradient-text">GRACIE AI</h1>
              <p className="text-[15px] font-normal text-[#333] text-adaptive-muted mt-1">Born Creators Group Assistant</p>
            </div>
          </div>
        </div>

        {/* Enhanced Authentication Card */}
        <Card className=" space-y-8 animate-scale-in">
          {step === 'email' && (
            <div className={"landing-page-auth-card gap-10"}>
              <div className="w-full !flex flex-col text-center">
                  <div className="!w-full !flex gap-1 justify-center !items-center text-[#F34F1A]  text-sm font-bold ">
                    <Lock className="h-4 w-4" />
                    <span>Employee Login</span>
                  </div>
                  <h2 className="w-full text-2xl  font-bold text-adaptive">Access Internal System</h2>
              </div>

              <form onSubmit={handleSubmit} className="w-full space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="email" className="ml-3 text-base font-medium text-[#4F4F4F]">Born Creators Email Address</Label>
                  <div className="relative w-full">
                    <Mail className="absolute left-4 h-5 w-5 text-adaptive-muted top-1/2 transform -translate-y-1/2 z-10" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="your.name@borncreators.com"
                      className="pl-12 text-adaptive"
                      disabled={isValidating}
                      autoFocus
                      autoComplete="email"
                    />
                  </div>
                </div>

                {error && (
                  <Alert variant="destructive" className="animate-fade-in border-destructive/50 bg-destructive/5">
                    <AlertCircle className="h-5 w-5" />
                    <AlertDescription className="text-base">{error}</AlertDescription>
                  </Alert>
                )}

                <Button
                  type="submit"
                  className="w-full h-12 text-base btn-auth-orange-clean font-bold"
                  disabled={isValidating || !email.trim()}
                >
                  {isValidating ? (
                    <div className="!text-white text-[16px] flex items-center space-x-2">
                      <div className="verification-spinner-enhanced"></div>
                      <span>Verifying Access...</span>
                    </div>
                  ) : (
                    <div className="!text-white text-[16px] font-bold flex items-center space-x-2">
                      <Sparkles className="h-5 w-5" />
                      <span>ACCESS GRACIE AI</span>
                    </div>
                  )}
                </Button>
              </form>

              {/*<div className="text-center">*/}
              {/*  <div className="inline-flex items-center space-x-2 text-sm text-adaptive-muted bg-accent/50 px-4 py-2 rounded-lg security-badge-enhanced">*/}
              {/*    <CheckCircle className="h-4 w-4 text-green-600" />*/}
              {/*    <span>Protected by enterprise-grade security</span>*/}
              {/*  </div>*/}
              {/*</div>*/}
            </div>
          )}

          {step === 'verifying' && (
            <div className="verification-screen-enhanced">
              <div className="flex flex-col gap-4 ">
                <div
                    className="h-24 w-24 mx-auto rounded-3xl bg-gradient-to-br from-bcg-blue to-bcg-blue/80 flex items-center justify-center relative overflow-hidden">
                  <ImageWithFallback
                      src={"/gracie-verifying.svg"}
                      alt="GRACIE AI"
                      width={79}
                      height={80}
                      className="object-contain z-10"
                  />
                </div>
                <h2 className="w-full text-2xl  font-bold text-adaptive">Verifying Access</h2>
              </div>

              <div className="verification-content-enhanced">
                <div className="verfication-box-title !flex flex-col gap-1">
                  <div className="verification-status-header">
                    <img src={"/icons/shield.svg"} width={32} height={32}/>
                    <span className="verification-status-title">Security Check in Progress</span>
                  </div>
                  <p className="verification-status-text">
                    Validating email domain and employee status
                  </p>
                </div>

                <div className="verification-steps-enhanced">
                  <div className="verification-step active"></div>
                  <div className="verification-step active"></div>
                  <div className="verification-step active"></div>
                  <div className="verification-step"></div>
                  <div className="verification-step"></div>
                </div>
              </div>
            </div>
          )}

          {step === 'success' && (
              <div className="text-center space-y-6 success-auth-screen">
                <div className="flex flex-col gap-4 ">
                  <div
                      className="h-24 w-24 mx-auto rounded-3xl bg-gradient-to-br from-bcg-blue to-bcg-blue/80 flex items-center justify-center relative overflow-hidden">
                    <ImageWithFallback
                        src={"/gracie-logo.png"}
                        alt="GRACIE AI"
                        width={79}
                        height={80}
                        className="object-contain z-10"
                    />
                  </div>
                  <h2 className="w-full text-2xl  font-bold text-adaptive">Access Granted! 🎉</h2>
                </div>

                <div className="verfication-box-title !flex flex-col gap-1">
                  <div className="verification-status-header">
                    <img src={"/icons/shield-check.svg"} width={32} height={32}/>
                    <span className="success-status-title ">Authentication Successful</span>
                  </div>
                  <p className="success-status-text">
                    Logged in as: <strong>{email}</strong>
                  </p>
                </div>
              </div>
          )}
        </Card>

        {/* Enhanced Footer */}
        <div className="text-center space-y-4 animate-fade-in">
          <p className="text-xs text-adaptive-muted footer-text-enhanced">
            Need help? Contact IT Support at{' '}
            <a href="mailto:support@endspace.com.au"
               className="text-bcg-orange hover:underline font-medium transition-colors">
              support@endspace.com.au
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
