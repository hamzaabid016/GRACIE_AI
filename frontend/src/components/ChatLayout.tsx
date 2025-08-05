import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { FeedbackDialog } from './FeedbackDialog';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { formatDistanceToNowStrict } from 'date-fns'
// import gracieImage from 'figma:asset/65b821e30c2ed6096df34b0dcabfe95f8e252111.png';
import {
  Menu,
  X,
  Moon,
  Sun,
  Plus,
  LogOut,
  HelpCircle,
  Crown
} from 'lucide-react';

export interface Chat {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: string;
}
interface NewChatContext {
  setRecentChats: React.Dispatch<React.SetStateAction<Chat[]>>;
  userEmail: string
}
interface ChatLayoutProps {
  children: React.ReactNode;
  userEmail: string;
  onSignOut: () => void;
  onNewChat: (ctx: NewChatContext) => void;
  onSelectChat: (chatId: number) => void;
  isAdmin?: boolean;
  onSwitchToAdmin?: () => void;
}

export function ChatLayout({
                             children,
                             userEmail,
                             onSignOut,
                             onNewChat,
                             onSelectChat,
                             isAdmin = false,
                             onSwitchToAdmin
                           }: ChatLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);

  const [recentChats, setRecentChats] = useState<Chat[]>([])

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const backendBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL;
        const encodedEmail = encodeURIComponent(userEmail);
        const res = await fetch(`${backendBaseUrl}/conversations/${encodedEmail}`,{
          method: 'GET',
          headers: {
            Accept: "application/json",
          },
        })
        if (!res.ok) {
          throw new Error("Failed to fetch conversations");
        }
        const data = await res.json();
        const chats: Chat[] = data.map((conv: any) => ({
          id: conv.id.toString(),
          title: conv.title || "Untitled",
          lastMessage: conv.lastMessage || "No messages yet",
          timestamp: formatDistanceToNowStrict(new Date(conv.created_at), { addSuffix: true }),
        }));
        setRecentChats(chats)
      } catch (error) {
        console.error("Failed to load conversations", error)
      }
    }

    fetchConversations()
  }, [userEmail])


  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    localStorage.setItem("toggleMode", String(!isDarkMode))
    document.documentElement.classList.toggle('dark');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const getInitials = (email: string) => {
    const name = email.split('@')[0];
    const parts = name.split('.');
    return parts.length > 1
        ? (parts[0][0] + parts[1][0]).toUpperCase()
        : name.substring(0, 2).toUpperCase();
  };

  return (
      <div className={`flex h-screen bg-background sidebar-background`}>
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'w-80' : 'w-0'} transition-all duration-300 border-r border-border bg-sidebar overflow-hidden shadow-soft`}>
          <div className="flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="p-6 border-b border-sidebar-border">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-medium text-adaptive text-xl">Recent Chats</h2>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleSidebar}
                    className="h-9 w-9 p-0 btn-ghost"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <Button
                  className="w-full text-base h-11 shadow-soft btn-new-chat rounded-[8px]"
                  onClick={() =>
                      onNewChat({
                        setRecentChats,
                        userEmail: userEmail
                      })
                  }
              >
                <Plus className="h-5 w-5 mr-2" />
                New Chat
              </Button>
            </div>

            {/* Recent Chats List */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
            <ScrollArea className="flex-1 p-3 custom-scrollbar">
              <div className="space-y-0.5">
                {recentChats.map((chat) => (
                    <div
                        key={chat.id}
                        className="sidebar-item p-2 rounded-0 chat-history"
                        onClick={() => onSelectChat(+chat.id)}
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-base truncate  flex-1 min-w-0 mr-2">{chat.title}</h3>
                        <span className="text-xs chat-timestamp whitespace-nowrap">
                      {chat.timestamp}
                    </span>
                      </div>
                    </div>
                ))}
              </div>
            </ScrollArea>
            </div>

            {/* Sidebar Footer */}
            <div className="flex flex-col gap-1 p-4 border-t border-sidebar-border">
              {/* Admin Access Button */}
              {isAdmin && onSwitchToAdmin && (
                  <div className={"flex items-center gap-1"}>
                    {/*{isDarkMode ? <img src={"/icons/dashboard-box-white.svg"}/> : <img src={"/icons/dashboard-box-black.png"}/>}*/}
                    <h1 className={"cursor-pointer text-adaptive !text-[15px] font-normal hover:text-bcg-orange"}  onClick={onSwitchToAdmin}>
                      Admin Dashboard
                    </h1>
                  </div>
              )}
              <div
                  onClick={() => setFeedbackDialogOpen(true)}
                  className="cursor-pointer w-full flex gap-1 items-center !text-[15px] font-normal text-adaptive h-10 hover:text-bcg-orange "
              >
                {/*<HelpCircle className="h-4 w-4 mr-2" />*/}
                Need Help or Report Issue
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Top Navigation */}
          <div className="nav-bar h-18 px-8 py-5 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {!sidebarOpen && (
                  <Button
                      variant="ghost"
                      size="sm"
                      onClick={toggleSidebar}
                      className="h-9 w-9 p-0 btn-ghost"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
              )}
              <div className="flex items-center space-x-3">
                {/*<div className="gracie-logo h-10 w-10 rounded-xl flex items-center justify-center">*/}
                {/*  <ImageWithFallback*/}
                {/*      src={"/"}*/}
                {/*      alt="Gracie AI"*/}
                {/*      className="h-8 w-8 object-contain"*/}
                {/*  />*/}
                {/*</div>*/}
                <h1 className="font-medium text-adaptive text-xl">GRACIE AI</h1>
                <span className="text-sm bg-accent text-adaptive px-3 py-1.5 rounded-full font-medium">
                Internal Assistant
              </span>
                {isAdmin && (
                    <Badge className="bg-bcg-orange text-white">
                      <Crown className="h-3 w-3 mr-1" />
                      Admin
                    </Badge>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFeedbackDialogOpen(true)}
                  className="h-9 px-4 text-sm text-adaptive btn-ghost"
              >
                <HelpCircle className="h-4 w-4 mr-2" />
                Need Help?
              </Button>

              <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleTheme}
                  className="h-9 w-9 p-0 btn-ghost"
              >
                {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>

              <Separator orientation="vertical" className="h-6" />

              <div className="flex items-center space-x-3">
                <ImageWithFallback
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
                    alt="Profile"
                    className="h-12 w-12 profile-image"
                    fallback={
                      <div className="h-12 w-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-soft">
                        <span className="text-base font-medium">{getInitials(userEmail)}</span>
                      </div>
                    }
                />

                {isAdmin && onSwitchToAdmin && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onSwitchToAdmin}
                        className="h-9 w-9 p-0 btn-ghost text-bcg-orange hover:text-bcg-orange"
                        title="Admin Dashboard"
                    >
                      <Crown className="h-4 w-4" />
                    </Button>
                )}

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={onSignOut}
                    className="h-9 w-9 p-0 text-destructive bcg-logout hover:text-destructive btn-ghost"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 overflow-hidden">
            {children}
          </div>
        </div>

        {/* General Feedback Dialog */}
        <FeedbackDialog
            isOpen={feedbackDialogOpen}
            onClose={() => setFeedbackDialogOpen(false)}
            userEmail={userEmail}
        />
      </div>
  );
}
