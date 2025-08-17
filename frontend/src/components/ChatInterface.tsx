import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
import { FeedbackDialog } from './FeedbackDialog';
import { Send, Bot, User, ThumbsDown, ThumbsUp, MoreHorizontal } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import ReactMarkdown from 'react-markdown';

// import gracieImage from 'figma:asset/65b821e30c2ed6096df34b0dcabfe95f8e252111.png';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  isAnimating?: boolean;
}

interface AppState {
  currentScreen: 'landing' | 'auth' | 'app' | 'admin';
  isAuthenticated: boolean;
  isAdmin: boolean;
  userEmail: string;
  activeConversation: number;
  hasActiveChat: boolean;
  chatInput: string;
  isLoading: boolean;
  isTransitioning: boolean;
  error: string | null;
  appReady: boolean;
}

interface MessageFeedback {
  [messageId: string]: {
    thumbsUp: boolean;
    thumbsDown: boolean;
  };
}

interface ChatInterfaceProps {
  userEmail: string;
  state: AppState;
}

export function ChatInterface({state, userEmail }: ChatInterfaceProps) {
  const getFirstName = (email: string) => {
    const name = email.split('@')[0];
    return name.split('.')[0].charAt(0).toUpperCase() + name.split('.')[0].slice(1);
  };

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState(state.chatInput || '');
  const [isTyping, setIsTyping] = useState(false);
  const [feedbackDialogOpen, setFeedbackDialogOpen] = useState(false);
  const [selectedMessageContent, setSelectedMessageContent] = useState('');
  const [messageFeedback, setMessageFeedback] = useState<MessageFeedback>({});
  const [isFirstInteraction, setIsFirstInteraction] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = (smooth = true) => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: smooth ? 'smooth' : 'auto',
        block: 'end'
      });
    }
  };

  useEffect(() => {
    // Add a slight delay for smooth scrolling
    const timeoutId = setTimeout(() => {
      scrollToBottom(true);
    }, 100);
    return () => clearTimeout(timeoutId);
  }, [messages, isTyping]);

  // Handle initial prompt if provided
  useEffect(() => {
    if (state.chatInput && isFirstInteraction) {
      // Small delay to ensure component is mounted
      setTimeout(() => {
        handleSendMessage();
      }, 300);
    }
  }, [state.chatInput]);

  useEffect(() => {
    const fetchMessages = async () => {
      if (!state.activeConversation) return;

      try {
        const backendBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL;
        const res = await fetch(`${backendBaseUrl}/messages/${state.activeConversation}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!res.ok) {
          throw new Error('Failed to fetch messages');
        }

        const data = await res.json();
        const mappedMessages: Message[] = data.map((msg: any) => ({
          id: msg.id.toString(),
          content: msg.content,
          sender: msg.sender === 'user' ? 'user' : 'assistant',
          timestamp: new Date(msg.created_at).toLocaleString(),
        }));
        console.log(mappedMessages)
        setMessages(mappedMessages);
      } catch (err) {
        console.error('Error fetching messages:', err);
      }
    };

    fetchMessages();
  }, [state.activeConversation]);

  const handleSendMessage = async () => {
    if (inputValue.trim() === '' || isSubmitting) return;

    setIsSubmitting(true);
    setIsFirstInteraction(false);

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue.trim(),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString(),
      isAnimating: true
    };

    // Add user message with animation
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Remove animation flag after transition
    setTimeout(() => {
      setMessages(prev =>
        prev.map(msg =>
          msg.id === userMessage.id
            ? { ...msg, isAnimating: false }
            : msg
        )
      );
    }, 500);

    // Start typing indicator with delay
    setTimeout(() => {
      setIsTyping(true);
      setIsSubmitting(false);
    }, 300);

    try {
      // Make API call to backend
      const backendBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL;
      const response = await fetch(`${backendBaseUrl}/ask`, {
        method: 'POST',
        mode: 'cors',
        credentials: 'omit',
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          query: userMessage.content,
          conversation_id: state.activeConversation
         }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Create AI response from backend data
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: data.result || data.response || data.answer || data.content || 'Sorry, I could not process your request.',
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString(),
        isAnimating: true
      };

      setIsTyping(false);
      setIsSubmitting(false);
      setMessages(prev => {
        const newMessages = [...prev, aiResponse];
        return newMessages;
      });

      // Remove animation flag after transition
      setTimeout(() => {
        setMessages(prev =>
          prev.map(msg =>
            msg.id === aiResponse.id
              ? { ...msg, isAnimating: false }
              : msg
          )
        );
      }, 500);

    } catch (error) {
      console.error('Error calling backend:', error);

      // Fallback response on error
      const errorResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Sorry, I encountered an error while processing your request. Please try again.',
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString(),
        isAnimating: true
      };

      setIsTyping(false);
      setIsSubmitting(false);
      setMessages(prev => [...prev, errorResponse]);

      // Remove animation flag after transition
      setTimeout(() => {
        setMessages(prev =>
          prev.map(msg =>
            msg.id === errorResponse.id
              ? { ...msg, isAnimating: false }
              : msg
          )
        );
      }, 500);
    }
  };

  const handleThumbsUp = (messageId: string) => {
    setMessageFeedback(prev => ({
      ...prev,
      [messageId]: {
        thumbsUp: !prev[messageId]?.thumbsUp,
        thumbsDown: false // Clear thumbs down if thumbs up is clicked
      }
    }));
  };

  const handleThumbsDown = (messageId: string) => {
    setMessageFeedback(prev => ({
      ...prev,
      [messageId]: {
        thumbsUp: false, // Clear thumbs up if thumbs down is clicked
        thumbsDown: !prev[messageId]?.thumbsDown
      }
    }));
  };

  const handleReportIssue = (messageContent: string) => {
    setSelectedMessageContent(messageContent);
    setFeedbackDialogOpen(true);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-background chat-interface-enhanced">
      {/* Messages Area with Enhanced Transitions */}
      <ScrollArea
        ref={scrollAreaRef}
        className={"flex-1 p-6 chat-layout-window !custom-scrollbar messages-area-enhanced overflow-y-auto"}
      >
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`message-container ${
                message.isAnimating ? 'message-entering' : 'message-stable'
              } ${message.sender === 'user' ? 'message-user' : 'message-assistant'}`}
            >
              <div className="flex space-x-4">
                <div className="flex-shrink-0">
                  <div className={`${
                    message.sender === 'assistant' 
                      ? '' 
                      : ''
                  }`}>
                    {message.sender === 'assistant' && (
                      <div className="h-8 w-8 rounded-lg  flex items-center justify-center">
                        <ImageWithFallback
                          src={"/gracie-grad-logo.png"}
                          alt="Gracie AI"
                          className="h-12 w-12 object-contain"
                        />
                      </div>
                    )
                    }
                  </div>
                </div>
                <div className="flex-1 space-y-3 message-content-wrapper">
                  <div className="flex items-center space-x-3">
                    <span className={`font-medium text-base text-adaptive message-sender ${
                        message.sender === 'assistant'
                            ? ''
                            : 'user-message-init'
                    }`}>
                      {message.sender === 'assistant' ? 'GRACIE AI' : 'You'}
                    </span>

                    {/*  <span className="text-sm text-adaptive-muted message-timestamp">*/}
                    {/*  {message.timestamp}*/}
                    {/*</span>*/}
                    </div>
                  <div className={`message-bubble-enhanced ${
                      message.sender === 'assistant' ? 'bubble-assistant' : 'bubble-user'
                  }`}>
                    {/* <p className="whitespace-pre-wrap text-adaptive leading-relaxed message-text">
                      {message.content}
                    </p> */}
                    <div className="
                                    message-text text-adaptive whitespace-normal leading-tight
                                    [&_*]:leading-tight
                                    [&_:is(p,ul,ol,li,h1,h2,h3,h4,h5,h6,blockquote,pre,table,hr)]:my-2
                                    [&_h1]:my-2 [&_h2]:my-2
                                    [&_ul]:pl-4 [&_ol]:pl-4
                                    [&_li]:my-0.5 [&_li>p]:my-
                                    [&_blockquote]:pl-3
                                    [&_>:first-child]:mt-0 [&_>:last-child]:mb-0
                                  "
                    >
                      <ReactMarkdown
                          components={{
                            p: ({node, ...props}) => <p {...props} />, // margins handled by wrapper
                            h1: (p) => <h1 className="text-2xl font-bold" {...p} />,
                            h2: (p) => <h2 className="text-xl font-semibold" {...p} />,
                            h3: (p) => <h3 className="text-lg font-semibold" {...p} />,
                            ul: (p) => <ul className="list-disc" {...p} />,
                            ol: (p) => <ol className="list-decimal" {...p} />,
                            li: (p) => <li {...p} />,
                            strong: (p) => <strong className="font-bold" {...p} />,
                            em: (p) => <em className="italic" {...p} />,
                            code: (p) => <code
                                className="bg-gray-100 px-1 rounded text-sm font-mono align-baseline" {...p} />,
                            blockquote: (p) => <blockquote
                                className="border-l-4 border-bcg-blue italic text-adaptive-muted" {...p} />,
                            a: (p) => <a className="text-bcg-blue underline" target="_blank"
                                         rel="noopener noreferrer" {...p} />,
                          }}
                      >
                        {message.content}
                      </ReactMarkdown>
                    </div>


                  </div>


                  {/* Enhanced Feedback buttons for assistant messages (skip the first welcome message) */}
                  {message.sender === 'assistant' && index > 0 && (
                      <div className="flex items-center space-x-2 mt-4 feedback-buttons-container">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleThumbsUp(message.id)}
                            className={`h-8 px-3 text-xs btn-feedback-enhanced ${
                                messageFeedback[message.id]?.thumbsUp ? 'feedback-active feedback-positive' : 'feedback-inactive'
                            }`}
                        >
                          <ThumbsUp className="h-3 w-3 mr-1"/>
                          This helped
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleThumbsDown(message.id)}
                            className={`h-8 px-3 text-xs btn-feedback-enhanced ${
                                messageFeedback[message.id]?.thumbsDown ? 'feedback-active feedback-negative' : 'feedback-inactive'
                            }`}
                        >
                          <ThumbsDown className="h-3 w-3 mr-1" />
                        This didn't help
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleReportIssue(message.content)}
                        className="h-8 px-3 text-xs feedback-inactive btn-ghost-enhanced"
                      >
                        <MoreHorizontal className="h-3 w-3 mr-1" />
                        Report issue
                      </Button>
                    </div>
                  )}
                </div>
                {message.sender !== 'assistant' && (
                    <div className="h-8 w-8 rounded-[50%] avatar-assistant  flex items-center justify-center">
                      <ImageWithFallback
                          src={"/gracie-for-qs.png"}
                          alt="Gracie AI"
                          className="h-6 w-6 object-contain"
                      />
                    </div>
                )
                }
              </div>
            </div>
          ))}

          {/* Enhanced Typing Indicator */}
          {isTyping && (
            <div className="typing-indicator-container">
              <div className="flex space-x-4">
                <div className="flex-shrink-0">
                  <div className="avatar-container avatar-assistant">
                    <div className="h-8 w-8 rounded-lg  flex items-center justify-center">
                      <ImageWithFallback
                        src={"/gracie-logo.png"}
                        alt="Gracie AI"
                        className="h-6 w-6 object-contain"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className="font-medium text-base text-adaptive">GRACIE AI</span>
                    <span className="text-sm text-bcg-orange typing-status">typing...</span>
                  </div>
                  <div className="typing-dots-enhanced">
                    <div className="flex space-x-1">
                      <div className="typing-dot" style={{ animationDelay: '0ms' }}></div>
                      <div className="typing-dot" style={{ animationDelay: '150ms' }}></div>
                      <div className="typing-dot" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Invisible div to scroll to */}
          <div ref={messagesEndRef} className="scroll-anchor" />
        </div>
      </ScrollArea>

      {/* Enhanced Input Area - always at the bottom */}
      <div className=" input-area-enhanced">
        <div className="max-w-4xl mx-auto">
          <div className="flex space-x-4 items-end input-container-enhanced relative">
            <div className="flex-1 relative">
              <Textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about policies, request access, find contacts, or get help with processes..."
                  className="textarea-enhanced pr-10" // Add padding for button
                  disabled={isTyping || isSubmitting}
                  rows={3}
              />
              <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping || isSubmitting}
                  className="absolute right-2 bottom-2 h-8 w-8 bg-[#FA541C] hover:bg-[#fa5f30] text-white rounded-full flex items-center justify-center shadow-md"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="mt-4 !text-[14px] text-center text-adaptive-muted help-text-enhanced">
            Can’t find what you need? Use the <a href={"/"} className={"!text-underline cursor-pointer"}>“Need Help”?</a> button to report
            issues or request assistance.
          </div>
        </div>
      </div>

      {/* Feedback Dialog */}
      <FeedbackDialog
          isOpen={feedbackDialogOpen}
          onClose={() => setFeedbackDialogOpen(false)}
          messageContent={selectedMessageContent}
          userEmail={userEmail}
      />
    </div>
  );
}
