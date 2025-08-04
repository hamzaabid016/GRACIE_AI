import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Sparkles, HelpCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
// import {NewChatContext} from "@/components/ChatLayout.tsx";
// import gracieImage from 'figma:asset/65b821e30c2ed6096df34b0dcabfe95f8e252111.png';

interface WelcomeScreenProps {
  onPromptSelect: (prompt: string) => void;
  userEmail: string;
}

export function WelcomeScreen({ onPromptSelect, userEmail }: WelcomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onPromptSelect(searchQuery.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(e);
    }
  };

  const getFirstName = (email: string) => {
    const name = email.split('@')[0];
    return name.split('.')[0].charAt(0).toUpperCase() + name.split('.')[0].slice(1);
  };

  return (
    <div className="flex flex-col h-full justify-center items-center p-8 welcome-container">
      <div className="max-w-4xl w-full space-y-12 animate-fade-in">
        {/* Header */}
        <div className="text-center space-y-8">
          <div className="text-center">
            <h1 className="text-5xl font-medium text-adaptive">Hello, {getFirstName(userEmail)}!</h1>
            <p className="text-lg text-bcg-orange mt-3">Welcome to Gracie AI - Your Born Creators Group Assistant</p>
          </div>
        </div>

        {/* Large Search Box */}
        <div className="space-y-8">
          <form onSubmit={handleSearch} className="relative">
            <div className="relative flex items-center shadow-strong rounded-[30px] overflow-hidden">
              <div className="absolute left-8 flex items-center justify-center">
                <div className="h-8 w-8 rounded-lg bg-bcg-blue/10 flex items-center justify-center">
                  <ImageWithFallback
                    src={"/"}
                    alt="Gracie AI"
                    className="h-6 w-6 object-contain"
                  />
                </div>
              </div>
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about policies, request access, find contacts, or get help with processes..."
                className="pl-20 pr-32 h-32 text-2xl input-search shadow-none text-adaptive rounded-[30px] border-2"
                style={{ borderRadius: '30px' }}
              />
              <Button
                type="submit"
                size="lg"
                disabled={!searchQuery.trim()}
                className="absolute right-4 h-20 px-8 btn-send text-lg"
              >
                <Sparkles className="h-6 w-6" />
              </Button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2 text-sm text-adaptive-muted">
            <HelpCircle className="h-4 w-4" />
            <span>Can't find what you need? Use the "Need Help?" button to report issues or request assistance.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
