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
import {GridIcon, HelpCircleIcon, PinIcon, SidebarLock} from "@/svgs";
import {cn} from "@/components/ui/utils.ts";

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
  switchDarkMode?: (val:boolean) => void
    activeConversation?: number | null
}

export function ChatLayout({
children,
userEmail,
onSignOut,
onNewChat,
onSelectChat,
isAdmin = false,
onSwitchToAdmin,
switchDarkMode,
    activeConversation

}: ChatLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
    const [isDarkMode, setIsDarkMode] = useState(() => {
        return localStorage.getItem("toggleMode") === "true";
    });
  const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);
  // const [selectedChat, setSelectedChat] = useState<string | null>(null)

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


    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDarkMode);
        localStorage.setItem("toggleMode", String(isDarkMode));
        switchDarkMode?.(isDarkMode);
    }, [isDarkMode])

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
        <div className={`${sidebarOpen ? 'w-80' : 'w-[70px]'} transition-all duration-300 sidebar-border bg-sidebar overflow-hidden shadow-soft`}>
          <div className={`flex flex-col h-full ${sidebarOpen ? "": "justify-between"}`}>
            {/* Sidebar Header */}
              <div className={`p-4 border-header-border ${sidebarOpen ? "" : "mt-2"}`}>
                  <div className="flex items-center justify-between mb-6">
                      {sidebarOpen && (
                          <div className="flex ml-4 mb-1 gap-2 items-center justify-center">
                              <ImageWithFallback
                                  src={"/gracie-logo.png"}
                                  alt="GRACIE AI"
                                  className="h-[48px] w-[48px] object-contain z-10"
                              />
                              <h2 className="sidebar-gracie-name">GRACIE AI</h2>
                          </div>
                      )}

                      <Button
                          variant="ghost"
                          onClick={toggleSidebar}
                          className="h-9 w-9 !p-0 btn-ghost"
                      >
                          <SidebarLock fill={isDarkMode ? "white" : "black"}/>
                      </Button>
                  </div>

                  {sidebarOpen && (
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
                  )}
              </div>

            {/* Recent Chats List */}
              {sidebarOpen && (
                  <div className="flex-1 overflow-y-auto custom-scrollbar">
                      <ScrollArea className="flex-1 pl-3 pt-3 pb-3  custom-scrollbar">
                          <div className="space-y-0.5">
                              {recentChats.map((chat) => (
                                  <div
                                      key={chat.id}
                                      className={`sidebar-item p-3 rounded-0 chat-history ${Number(chat.id) === activeConversation ? "active-chat":""}`}
                                      onClick={() => {
                                          onSelectChat(+chat.id)
                                      }}
                                  >
                                      <div className="flex items-center justify-between">
                                          <h3 className="font-medium text-base truncate flex-1 min-w-0 mr-2">{chat.title}</h3>
                                          <span className="text-xs chat-timestamp whitespace-nowrap">
                                            <PinIcon fill={Number(chat.id) === activeConversation ? "#F34F1A": "#1A1A1A"} />
                                          </span>
                                      </div>
                                  </div>
                              ))}
                          </div>
                      </ScrollArea>
                  </div>
              )}

            {/* Sidebar Footer */}
            <div className="flex flex-col gap-1 p-4 sidebar-footer-border">
                  {isAdmin && onSwitchToAdmin && (
                      <div className="flex items-center gap-2 cursor-pointer" onClick={onSwitchToAdmin}>
                          <GridIcon fill={isDarkMode ? "white" : "black"}/>
                          {sidebarOpen && (
                              <h1 className="text-adaptive !text-[15px] font-normal hover:text-bcg-orange">
                                  Admin Dashboard
                              </h1>
                          )}
                      </div>
                  )}

                  <div
                      onClick={() => setFeedbackDialogOpen(true)}
                      className="cursor-pointer w-full flex gap-2 items-center !text-[15px] font-normal text-adaptive h-10 hover:text-bcg-orange"
                  >
                      <HelpCircle className="h-[23px] w-[23px]"/>
                      {sidebarOpen && <span>Need Help or Report Issue</span>}
                  </div>
              </div>
          </div>
        </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col">
              {/* Top Navigation */}
              <div className={`nav-bar h-18 px-8 py-5 flex items-center justify-between`}>
                  <div className="flex items-center space-x-4">
                      {/*{!sidebarOpen && (*/}
                      {/*    <Button*/}
                      {/*        variant="ghost"*/}
                      {/*        size="sm"*/}
                      {/*        onClick={toggleSidebar}*/}
                      {/*        className="h-9 w-9 p-0 btn-ghost"*/}
                      {/*    >*/}
                      {/*        <Menu className="h-5 w-5"/>*/}
                      {/*    </Button>*/}
                      {/*)}*/}
                      <div className="flex items-center space-x-3">
                          <Button
                              onClick={() => setIsDarkMode(false)}
                        size="sm"
                        className={cn(
                            "h-9 px-3 text-sm rounded-full transition-all",
                            isDarkMode
                                ? "text-[#828282;]"
                                : "light-mode-sun text-orange-600 shadow-inner"
                        )}
                    >
                        <Sun className="h-4 w-4" />
                    </Button>

                    <Button
                        onClick={() => setIsDarkMode(true)}
                        size="sm"
                        className={cn(
                            "h-9 px-3 text-sm rounded-full transition-all",
                            isDarkMode
                                ? "dark-mode-moon text-orange-500 shadow-inner"
                                : "text-muted-foreground"
                        )}
                    >
                        <Moon className="h-4 w-4" />
                    </Button>


                </div>
            </div>

              <div className="flex items-center space-x-2">
                  <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setFeedbackDialogOpen(true)}
                      className="h-9 text-sm text-adaptive btn-ghost"
                  >
                      <HelpCircleIcon stroke={isDarkMode ? "#E0E0E0" :"#000"} />
                  </Button>

                  <Separator orientation="vertical" className="h-6"/>

                  <div className="flex items-center  space-x-2">
                      <div className={"avatar-assistant rounded-[50%]"}>
                          <ImageWithFallback
                              src="/gracie-for-qs.png"
                              alt="Profile"
                            className="h-[38px] w-[38px] profile-image"
                            fallback={
                              <div className="h-12 w-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-soft">
                                <span className="text-base font-medium">{getInitials(userEmail)}</span>
                              </div>
                            }
                            />
                      </div>

                {/*{isAdmin && onSwitchToAdmin && (*/}
                {/*    <Button*/}
                {/*        variant="ghost"*/}
                {/*        size="sm"*/}
                {/*        onClick={onSwitchToAdmin}*/}
                {/*        className="h-9 w-9 p-0 btn-ghost text-bcg-orange hover:text-bcg-orange"*/}
                {/*        title="Admin Dashboard"*/}
                {/*    >*/}
                {/*      <Crown className="h-4 w-4" />*/}
                {/*    </Button>*/}
                {/*)}*/}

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
