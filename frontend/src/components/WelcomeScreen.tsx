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
  isDarkMode: boolean
}

export function WelcomeScreen({ onPromptSelect, userEmail, isDarkMode }: WelcomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // const isDarkMode = localStorage.getItem("toggleMode")
  const isActuallyDarkMode = document.documentElement.classList.contains('dark');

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
    <div className="flex flex-col h-full  items-center p-8 chat-layout-window">

      <div className={"w-full max-w-[996px] h-[175px] flex justify-center"}>
        {/*<h1 className={"welcome-banner-title"}>Welcome to Gracie</h1>*/}
        {/*<p className={"welcome-banner-text"}>Your Born Creators Group Assistant </p>*/}
        {/*<p className={"welcome-banner-text"}>GRACIE helps with internal company resources and processes.</p>*/}
        <ImageWithFallback
            src={`/${isActuallyDarkMode  ? "dark-chat-card.png" :"chat-card.png"}`}
            alt="Gracie AI"
            className=" object-cover"
        />
      </div>
      <div className="max-w-4xl !h-full flex flex-col w-full space-y-2 justify-center items-center animate-fade-in">

        <h1 className={"admin-text"}>Hello, {getFirstName(userEmail)}!</h1>

        {/* Large Search Box */}
        <div className="!w-full">
          <form onSubmit={handleSearch} className="relative">
            <div className="relative flex items-center shadow-strong rounded-[30px] overflow-hidden">
              {/*<div className="absolute left-8 flex items-center justify-center">*/}
              {/*  <div className="h-8 w-8 rounded-lg bg-bcg-blue/10 flex items-center justify-center">*/}
              {/*    <ImageWithFallback*/}
              {/*      src={"/"}*/}
              {/*      alt="Gracie AI"*/}
              {/*      className="h-6 w-6 object-contain"*/}
              {/*    />*/}
              {/*  </div>*/}
              {/*</div>*/}
              <div className={"w-full"}>
                <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask about policies, request access, find contacts, or get help with processes..."
                    className="p-4 h-[106px] input-search shadow-none input-text !text-chat-question placeholder-top border-1"
                    style={{borderRadius: '30px'}}
                />
                <button
                    type="submit"
                    disabled={!searchQuery.trim()}
                    className="absolute right-4 bottom-3 h-8 w-8 bg-[#FA541C] hover:bg-[#fa5f30] text-white rounded-full flex items-center justify-center shadow-md"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>

              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2 text-sm text-adaptive-muted">
            <HelpCircle className="h-4 w-4"/>
            <span className={"cursor-pointer"}>Can't find what you need? Use the <a href={"/"} className={" cursor-pointer !text-underline"}>"Need Help?"</a> button to report issues or request assistance.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
