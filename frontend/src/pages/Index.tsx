
import React from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TeamImageSection from "@/components/TeamImageSection";
import AdaptiveAISection from "@/components/AdaptiveAISection";
import AIAgentsSection from "@/components/AIAgentsSection";
import FeaturesSection from "@/components/FeaturesSection";
import IntegrationSection from "@/components/IntegrationSection";
import PricingSection from "@/components/PricingSection";
import VideoSection from "@/components/VideoSection";
import EarlyAccessSection from "@/components/EarlyAccessSection";
import NewsletterSection from "@/components/NewsletterSection";
import FooterSection from "@/components/FooterSection";
import { Loader2, AlertTriangle, RefreshCw, Crown, Sparkles, Shield, Zap } from 'lucide-react';

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AuthenticationScreen } from "@/components/AuthenticationScreen";
import { AdminDashboard } from "@/components/AdminDashboard";
import { ChatLayout } from "@/components/ChatLayout";
import { ChatInterface } from "@/components/ChatInterface";
import {WelcomeScreen} from "@/components/WelcomeScreen.tsx";
import {ImageWithFallback} from "@/components/figma/ImageWithFallback.tsx";
import { LandingPage } from "@/components/LandingPage";
import { Chat } from "../components/ChatLayout";

// const Index = () => {
//   return (
//     <div className="min-h-screen bg-[#0a0b14] text-white">
//
//     </div>
//   );
// };
//
// export default Index;


interface AppState {
    currentScreen: 'landing' | 'auth' | 'app' | 'admin';
    isAuthenticated: boolean;
    isAdmin: boolean;
    userEmail: string;
    hasActiveChat: boolean;
    activeConversation: number | null,
    chatInput: string;
    isLoading: boolean;
    isTransitioning: boolean;
    error: string | null;
    appReady: boolean;
}
interface NewChatContext {
    setRecentChats: React.Dispatch<React.SetStateAction<Chat[]>>;
    userEmail: string;
}

const Index  = () => {
    const [state, setState] = React.useState<AppState>({
        currentScreen: 'auth',
        isAuthenticated: false,
        isAdmin: false,
        userEmail: '',
        hasActiveChat: false,
        chatInput: '',
        activeConversation: null,
        isLoading: true,
        isTransitioning: false,
        error: null,
        appReady: false
    });
    const [isDarkMode, setIsDarkMode] = React.useState(false)
    const [recentChats, setRecentChats] = React.useState<Chat[]>([]);
    // Admin email domains and specific admin users
    const adminDomains = ['admin.bcg.com', 'endspace.com.au'];
    const adminUsers = ['admin@borncreators.com', 'gracie.admin@bcg.com', 'system@endspace.com.au'];

    // Check if user is admin
    const checkAdminStatus = (email: string): boolean => {
        const domain = email.split('@')[1];
        return adminDomains.includes(domain) || adminUsers.includes(email.toLowerCase());
    };

    // Enhanced screen transition with loading state
    const transitionToScreen = async (newScreen: AppState['currentScreen'], additionalUpdates?: Partial<AppState>) => {
        setState(prev => ({ ...prev, isTransitioning: true }));

        // Add a brief delay for smooth transition
        await new Promise(resolve => setTimeout(resolve, 300));

        setState(prev => ({
            ...prev,
            currentScreen: newScreen,
            isTransitioning: false,
            ...additionalUpdates
        }));
    };

    // Check for stored authentication on app load with enhanced loading
    React.useEffect(() => {
        const initializeApp = async () => {
            try {
                setState(prev => ({ ...prev, isLoading: true }));

                // Simulate app initialization time
                await new Promise(resolve => setTimeout(resolve, 1500));

                const storedEmail = localStorage.getItem('gracie_user_email');
                const storedAuth = localStorage.getItem('gracie_authenticated');
                const storedAdmin = localStorage.getItem('gracie_admin_status');

                if (storedEmail && storedAuth === 'true') {
                    const adminStatus = storedAdmin === 'true' || checkAdminStatus(storedEmail);
                    const backendBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL;
                    const chatRes = await fetch(`${backendBaseUrl}/conversations/${storedEmail}`);
                    const chatData = await chatRes.json();
                    const chats: Chat[] = chatData.map((conv: any) => ({
                        id: conv.id.toString(),
                        title: conv.title || "Untitled",
                        lastMessage: conv.lastMessage || "No messages yet",
                        timestamp: new Date(conv.created_at).toLocaleString(),
                    }));

                    const latestChat = chats[0] || null;

                    setRecentChats(chats);
                    setState(prev => ({
                        ...prev,
                        userEmail: storedEmail,
                        isAuthenticated: true,
                        isAdmin: adminStatus,
                        currentScreen: 'app',
                        isLoading: false,
                        appReady: true,
                        activeConversation: latestChat ? parseInt(latestChat.id) : null,
                        hasActiveChat: !!latestChat
                    }));
                } else {
                    setState(prev => ({
                        ...prev,
                        isLoading: false,
                        appReady: true
                    }));
                }
            } catch (error) {
                setState(prev => ({
                    ...prev,
                    error: 'Failed to initialize application. Please refresh and try again.',
                    isLoading: false
                }));
            }
        };

        initializeApp();
    }, []);

    const handleProceedToLogin = () => {
        transitionToScreen('auth');
    };

    const handleAuthenticate = async (email: string) => {
        setState(prev => ({ ...prev, isTransitioning: true }));

        try {
            // Call backend login endpoint
            const backendBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL;
            const response = await fetch(`${backendBaseUrl}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            });

            if (!response.ok) {
                throw new Error('Authentication failed');
            }

            const data = await response.json();
            const isAdmin = data.role && data.role.toLowerCase() === 'admin';

            // Get conversations
            const convoRes = await fetch(`${backendBaseUrl}/conversations/${encodeURIComponent(email)}`);
            const convos = await convoRes.json();

            let activeConversationId: number | null = null;
            let hasActiveChat = false;

            if (convos.length > 0) {
            activeConversationId = convos[0].id;
            hasActiveChat = true;
            } else {
            // No conversations, create a new empty one
            const createRes = await fetch(`${backendBaseUrl}/conversation`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ user_email: email }),
            });

            if (!createRes.ok) throw new Error("Failed to create initial conversation");

            const newConvo = await createRes.json();
            activeConversationId = newConvo.id;
            hasActiveChat = false; // even though we have an ID, no messages yet
            }
            // Store authentication state
            localStorage.setItem('gracie_user_email', email);
            localStorage.setItem('gracie_authenticated', 'true');
            localStorage.setItem('gracie_admin_status', isAdmin ? 'true' : 'false');

            await transitionToScreen('app', {
                userEmail: email,
                isAuthenticated: true,
                isAdmin: isAdmin,
                activeConversation: activeConversationId,
                hasActiveChat,
            });
        } catch (error) {
            setState(prev => ({
                ...prev,
                error: 'Authentication failed. Please try again.',
                isTransitioning: false
            }));
        }
    };

    const handleSignOut = async () => {
        setState(prev => ({ ...prev, isTransitioning: true }));

        // Clear stored authentication
        localStorage.removeItem('gracie_user_email');
        localStorage.removeItem('gracie_authenticated');
        localStorage.removeItem('gracie_admin_status');

        await transitionToScreen('landing', {
            isAuthenticated: false,
            isAdmin: false,
            userEmail: '',
            hasActiveChat: false,
            chatInput: '',
            activeConversation: null
        });
    };

    const handlePromptSelect = (prompt: string) => {
        if (!state.activeConversation) {
            console.warn("No conversation ID set before input");
            return;
        }
        setState(prev => ({
            ...prev,
            chatInput: prompt,
            hasActiveChat: true
        }));
    };

    const handleNewChat = async ({ userEmail, setRecentChats }: NewChatContext) => {
        const backendBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL;
        const res = await fetch(`${backendBaseUrl}/conversation`,{
            method: 'POST',
            mode: 'cors',
            credentials: 'omit',
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({ user_email: userEmail }),
        })
        if (!res.ok) {
            throw new Error("Failed to fetch conversations");
        }
        const data = await res.json();
        const newChat: Chat = {
            id: data.id.toString(),
            title: data.title || "Untitled",
            lastMessage: "No messages yet",
            timestamp: new Date(data.created_at).toLocaleString(),
        };
        setRecentChats((prev)=>[newChat, ...prev])
        setState(prev => ({
            ...prev,
            activeConversation: parseInt(newChat.id),
            hasActiveChat: false,
            chatInput: ''
        }));
    };

    const handleSwitchToAdmin = async () => {
        if (state.isAdmin) {
            await transitionToScreen('admin', {
                hasActiveChat: false,
                chatInput: ''
            });
        }
    };

    const handleSwitchToApp = async () => {
        await transitionToScreen('app');
    };

    const handleRetry = () => {
        setState(prev => ({ ...prev, error: null }));
        window.location.reload();
    };

    const handleSelectChat = (chatId: number) => {
        setState(prev => ({
            ...prev,
            activeConversation: chatId,
            hasActiveChat: true,
            chatInput: ""
        }));
    };
    // Enhanced Loading Splash Screen
    if (state.isLoading && !state.appReady) {
        return (
            <div className="app-loading-screen-enhanced">
                <div className="loading-content-enhanced">
                    {/* Enhanced Logo */}
                    <div className="loading-logo-enhanced">
                        <div className="loading-logo-container">
                            <ImageWithFallback
                                src={""}
                                alt="GRACIE AI"
                                className="h-20 w-20 object-contain z-10"
                            />
                        </div>
                    </div>

                    {/* Enhanced Title */}
                    <div className="space-y-4">
                        <h1 className="loading-title-enhanced">
                            GRACIE AI
                        </h1>
                        <p className="loading-subtitle-enhanced">
                            Born Creators Group Assistant
                        </p>
                    </div>

                    {/* Enhanced Loading Progress */}
                    <div className="loading-progress-enhanced">
                        <div className="loading-spinner-enhanced"></div>
                        <div className="loading-progress-bar-enhanced"></div>
                        <div className="loading-dots-enhanced">
                            <div className="loading-dot-enhanced"></div>
                            <div className="loading-dot-enhanced"></div>
                            <div className="loading-dot-enhanced"></div>
                            <div className="loading-dot-enhanced"></div>
                            <div className="loading-dot-enhanced"></div>
                        </div>
                        <p className="loading-status-enhanced">
                            Initializing your AI assistant...
                        </p>
                    </div>

                    {/* Enhanced Feature Preview */}
                    <div className="loading-features-enhanced">
                        <div className="loading-feature-enhanced">
                            <div className="loading-feature-icon icon-ai">
                                <Sparkles />
                            </div>
                            <span className="loading-feature-text">AI Assistance</span>
                        </div>
                        <div className="loading-feature-enhanced">
                            <div className="loading-feature-icon icon-chat">
                                <Zap />
                            </div>
                            <span className="loading-feature-text">Smart Chat</span>
                        </div>
                        <div className="loading-feature-enhanced">
                            <div className="loading-feature-icon icon-secure">
                                <Shield />
                            </div>
                            <span className="loading-feature-text">Enterprise Security</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Error State
    if (state.error) {
        return (
            <div className="h-screen bg-gradient-to-br from-background to-accent flex items-center justify-center p-6">
                <Card className="max-w-md w-full card-elevated animate-scale-in">
                    <CardContent className="p-8 text-center space-y-6">
                        <div className="flex items-center justify-center">
                            <div className="h-16 w-16 bg-red-100 rounded-full flex items-center justify-center">
                                <AlertTriangle className="h-8 w-8 text-red-600" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h2 className="text-xl font-semibold text-foreground">Something went wrong</h2>
                            <p className="text-muted-foreground text-sm">{state.error}</p>
                        </div>

                        <Button onClick={handleRetry} className="w-full h-[27px] !text-white  btn-auth-orange">
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Try Again
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    // Screen Transition Overlay
    const TransitionOverlay = () => (
        state.isTransitioning && (
            <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
                <div className="flex items-center space-x-3 bg-card/90 px-6 py-4 rounded-xl shadow-strong animate-scale-in">
                    <Loader2 className="h-5 w-5 animate-spin text-bcg-blue" />
                    <span className="text-foreground font-medium">Loading...</span>
                </div>
            </div>
        )
    );

    // Screen Container with Transition Effects
    const ScreenContainer = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
        <div className={`min-h-screen ${className} ${state.isTransitioning ? 'opacity-50' : 'opacity-100'} transition-all duration-300 ease-in-out animate-fade-in`}>
            {children}
            <TransitionOverlay />
        </div>
    );

    // Show landing page first
    // if (state.currentScreen === 'landing') {
    //     return (
    //         <ScreenContainer>
    //             <LandingPage onProceedToLogin={handleProceedToLogin} />
    //         </ScreenContainer>
    //     );
    // }

    // Show authentication screen if proceeding from landing
    if (state.currentScreen === 'auth' || !state.isAuthenticated) {
        return (
            <ScreenContainer className={"landing-background"}>
                <AuthenticationScreen onAuthenticate={handleAuthenticate} />
            </ScreenContainer>
        );
    }

    // Show admin dashboard
    if (state.currentScreen === 'admin' && state.isAdmin) {
        return (
            <ScreenContainer className="bg-background">
                <AdminDashboard
                    userEmail={state.userEmail}
                    onSignOut={handleSignOut}
                    onSwitchToApp={handleSwitchToApp}
                />
            </ScreenContainer>
        );
    }

    // Show main application after authentication
    return (
        <ScreenContainer className="h-screen bg-background">
            <div className="h-screen relative">
                {/* Admin Badge Indicator */}
                {/*{state.isAdmin && (*/}
                {/*    <div className="fixed top-4 right-4 z-40 no-print">*/}
                {/*        <div className="bg-bcg-orange text-white px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 shadow-glow-orange animate-pulse-glow">*/}
                {/*            <Crown className="h-3 w-3" />*/}
                {/*            <span>Admin Mode Available</span>*/}
                {/*        </div>*/}
                {/*    </div>*/}
                {/*)}*/}

                <ChatLayout
                    userEmail={state.userEmail}
                    onSignOut={handleSignOut}
                    onNewChat={handleNewChat}
                    onSelectChat={handleSelectChat}
                    isAdmin={state.isAdmin}
                    onSwitchToAdmin={handleSwitchToAdmin}
                    switchDarkMode={(val)=> setIsDarkMode(val)}
                    activeConversation={state.activeConversation}
                >
                    {/* Enhanced Content Container with Smooth Transitions */}
                    <div className="h-full flex flex-col relative overflow-hidden chat-layout-window">
                        {/* Welcome Screen */}
                        <div className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                            !state.hasActiveChat ? "opacity-100 translate-y-0 scale-100" : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
                        }`}
                        >
                            <WelcomeScreen onPromptSelect={handlePromptSelect} userEmail={state.userEmail} isDarkMode={isDarkMode}/>
                        </div>

                        {/* Chat Interface */}
                        <div className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                            state.hasActiveChat ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
                        }`}>
                            {(state.hasActiveChat && state.activeConversation )&&(
                                <div className="h-full animate-fade-in">
                                    <ChatInterface state={state} userEmail={state.userEmail} />
                                </div>
                            )}
                        </div>
                    </div>
                </ChatLayout>
            </div>
        </ScreenContainer>
    )
}

export default Index;
