import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Mail, CheckCircle, AlertCircle, Sparkles, Lock, Shield } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import gracieImage from 'figma:asset/65b821e30c2ed6096df34b0dcabfe95f8e252111.png';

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
            <div className="auth-logo-enhanced h-20 w-20 rounded-2xl flex items-center justify-center animate-pulse-glow">
              <ImageWithFallback 
                src={gracieImage} 
                alt="GRACIE AI" 
                className="h-16 w-16 object-contain"
              />
            </div>
            <div className="text-left">
              <h1 className="text-4xl font-medium text-adaptive tracking-tight">GRACIE AI</h1>
              <p className="text-lg text-adaptive-muted mt-1">Born Creators Group Assistant</p>
            </div>
          </div>
        </div>

        {/* Enhanced Authentication Card */}
        <Card className="auth-card-enhanced p-8 space-y-8 animate-scale-in">
          {step === 'email' && (
            <>
              <div className="auth-header-enhanced -mx-8 -mt-8 p-6 mb-6">
                <div className="text-center space-y-3">
                  <div className="inline-flex items-center space-x-2 bg-bcg-blue/10 text-bcg-blue px-4 py-2 rounded-full text-sm font-medium">
                    <Lock className="h-4 w-4" />
                    <span>Employee Login</span>
                  </div>
                  <h2 className="text-2xl font-medium text-adaptive">Access Internal System</h2>
                  <p className="text-adaptive-muted leading-relaxed">
                    Please enter your Born Creators Group email address to access GRACIE AI
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-base font-medium text-adaptive">Company Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 h-5 w-5 text-adaptive-muted top-1/2 transform -translate-y-1/2 z-10" />
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="your.name@borncreators.com"
                      className="input-auth-enhanced pl-12 text-adaptive"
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
                  className="w-full h-12 text-base btn-auth-orange-clean font-medium" 
                  disabled={isValidating || !email.trim()}
                >
                  {isValidating ? (
                    <div className="flex items-center space-x-2">
                      <div className="verification-spinner-enhanced"></div>
                      <span>Verifying Access...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Sparkles className="h-5 w-5" />
                      <span>ACCESS GRACIE AI</span>
                    </div>
                  )}
                </Button>
              </form>

              <div className="text-center">
                <div className="inline-flex items-center space-x-2 text-sm text-adaptive-muted bg-accent/50 px-4 py-2 rounded-lg security-badge-enhanced">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Protected by enterprise-grade security</span>
                </div>
              </div>
            </>
          )}

          {step === 'verifying' && (
            <div className="verification-screen-enhanced">
              <div className="verification-logo-enhanced">
                <div className="h-24 w-24 mx-auto rounded-3xl bg-gradient-to-br from-bcg-blue to-bcg-blue/80 flex items-center justify-center relative overflow-hidden">
                  <ImageWithFallback 
                    src={gracieImage} 
                    alt="GRACIE AI" 
                    className="h-16 w-16 object-contain z-10"
                  />
                </div>
              </div>
              
              <div className="verification-content-enhanced">
                <h2 className="verification-title-enhanced">Verifying Access</h2>
                <p className="verification-subtitle-enhanced">
                  Authenticating your credentials against the Born Creators Group employee directory...
                </p>
                
                <div className="verification-progress-enhanced"></div>
                
                <div className="verification-status-enhanced">
                  <div className="verification-status-header">
                    <Shield className="h-5 w-5 verification-status-icon" />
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
            <div className="text-center space-y-6 animate-scale-in">
              <div className="status-icon success h-20 w-20 mx-auto flex items-center justify-center shadow-glow-blue">
                <CheckCircle className="h-10 w-10 text-white" />
              </div>
              
              <div className="space-y-4">
                <h2 className="text-2xl font-medium text-adaptive">Access Granted! 🎉</h2>
                <p className="text-adaptive-muted leading-relaxed max-w-sm mx-auto">
                  Welcome to GRACIE AI! You're being redirected to your personalized dashboard...
                </p>
                
                <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg p-4 success-status-enhanced">
                  <div className="flex items-center justify-center space-x-2 text-green-700 dark:text-green-300">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-medium">Authentication Successful</span>
                  </div>
                  <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                    Logged in as: <strong>{email}</strong>
                  </p>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Enhanced Footer */}
        <div className="text-center space-y-4 animate-fade-in">
          <p className="text-xs text-adaptive-muted footer-text-enhanced">
            Need help? Contact IT Support at{' '}
            <a href="mailto:support@endspace.com.au" className="text-bcg-orange hover:underline font-medium transition-colors">
              support@endspace.com.au
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}