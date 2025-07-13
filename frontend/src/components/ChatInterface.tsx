import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
import { FeedbackDialog } from './FeedbackDialog';
import { Send, Bot, User, ThumbsDown, ThumbsUp, MoreHorizontal } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import gracieImage from 'figma:asset/65b821e30c2ed6096df34b0dcabfe95f8e252111.png';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  isAnimating?: boolean;
}

interface MessageFeedback {
  [messageId: string]: {
    thumbsUp: boolean;
    thumbsDown: boolean;
  };
}

interface ChatInterfaceProps {
  userEmail: string;
  initialPrompt?: string;
}

export function ChatInterface({ userEmail, initialPrompt }: ChatInterfaceProps) {
  const getFirstName = (email: string) => {
    const name = email.split('@')[0];
    return name.split('.')[0].charAt(0).toUpperCase() + name.split('.')[0].slice(1);
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: `Hi ${getFirstName(userEmail)}! I'm GRACIE, your internal assistant here at Born Creators Group. I'm here to help you with company policies, processes, access requests, contact information, and more. What would you like assistance with today?`,
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString(),
      isAnimating: false
    }
  ]);
  const [inputValue, setInputValue] = useState(initialPrompt || '');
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
    if (initialPrompt && isFirstInteraction) {
      // Small delay to ensure component is mounted
      setTimeout(() => {
        handleSendMessage();
      }, 300);
    }
  }, [initialPrompt]);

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

    // Simulate AI response with realistic timing
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: generateGracieResponse(userMessage.content),
        sender: 'assistant',
        timestamp: new Date().toLocaleTimeString(),
        isAnimating: true
      };
      
      setIsTyping(false);
      setMessages(prev => [...prev, aiResponse]);
      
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
    }, 1500 + Math.random() * 1000); // Variable response time for realism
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

  const generateGracieResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase();
    
    // Policy-related responses
    if (lowerInput.includes('policy') || lowerInput.includes('remote work') || lowerInput.includes('pto') || lowerInput.includes('vacation')) {
      const policyResponses = [
        "I can help you with company policies! Our remote work policy allows for flexible arrangements with manager approval. You can find the complete policy document in the employee handbook on the intranet under HR > Policies. Would you like me to connect you with HR for specific questions?",
        "For policy information, I recommend checking our internal wiki at wiki.company.com or contacting the HR team directly. Our main policies cover remote work, PTO, expense reporting, and code of conduct. What specific policy area are you interested in?",
        "Company policies are regularly updated and available on our internal portal. For the most current information on remote work, benefits, or conduct policies, visit hr.company.com or reach out to hr@company.com. Is there a specific policy question I can help clarify?"
      ];
      return policyResponses[Math.floor(Math.random() * policyResponses.length)];
    }
    
    // Access request responses
    if (lowerInput.includes('access') || lowerInput.includes('permission') || lowerInput.includes('system') || lowerInput.includes('application')) {
      const accessResponses = [
        "For system access requests, please submit a ticket through our IT service portal at servicedesk.company.com. You'll need your manager's approval for most applications. Common systems include Salesforce, Jira, and Adobe Creative Suite. What system do you need access to?",
        "Access requests should be submitted via our IT portal with business justification and manager approval. Typical processing time is 1-2 business days. For urgent requests, contact IT directly at it-support@company.com or extension 1234.",
        "I can guide you through the access request process! Visit servicedesk.company.com, select 'New Access Request', fill in the required details, and get your manager's digital approval. For questions, contact the IT helpdesk."
      ];
      return accessResponses[Math.floor(Math.random() * accessResponses.length)];
    }
    
    // Contact/directory responses
    if (lowerInput.includes('contact') || lowerInput.includes('who') || lowerInput.includes('department') || lowerInput.includes('phone') || lowerInput.includes('email')) {
      const contactResponses = [
        "You can find contact information in our internal directory at directory.company.com. For quick reference: IT Support (ext. 1234), HR (ext. 5678), Finance (ext. 9012). Who specifically are you trying to reach?",
        "Our employee directory is available on the intranet homepage. You can search by name, department, or role. For immediate assistance: Reception (ext. 0), Security (ext. 911), Facilities (ext. 4567). What department or person are you looking for?",
        "Contact details are maintained in our company directory. Key contacts include: CEO Office (ceo@company.com), HR (hr@company.com), IT (it-support@company.com). Use the search function on the intranet to find specific colleagues."
      ];
      return contactResponses[Math.floor(Math.random() * contactResponses.length)];
    }
    
    // HR/Benefits responses
    if (lowerInput.includes('hr') || lowerInput.includes('benefits') || lowerInput.includes('payroll') || lowerInput.includes('health') || lowerInput.includes('insurance')) {
      const hrResponses = [
        "For HR-related inquiries, you can contact our HR team at hr@company.com or visit them on the 3rd floor. They handle benefits enrollment, payroll questions, and policy clarifications. Our benefits portal is at benefits.company.com. What HR topic can I help with?",
        "HR services include benefits management, payroll support, and policy guidance. Open enrollment period is typically in November. For immediate payroll questions, contact payroll@company.com. The HR team is available Mon-Fri, 9 AM - 5 PM.",
        "Our comprehensive benefits package includes health insurance, dental, vision, 401(k), and professional development opportunities. Visit the HR portal for detailed information or schedule a meeting with our HR business partners."
      ];
      return hrResponses[Math.floor(Math.random() * hrResponses.length)];
    }
    
    // Expense/Finance responses
    if (lowerInput.includes('expense') || lowerInput.includes('report') || lowerInput.includes('finance') || lowerInput.includes('receipt') || lowerInput.includes('reimbursement')) {
      const expenseResponses = [
        "For expense reporting, use our Expensify system at expensify.company.com. Submit receipts within 30 days of purchase, ensure manager approval, and follow the expense policy guidelines. Finance team can be reached at finance@company.com for questions.",
        "Expense reports should be submitted monthly through our expense management system. Requirements include original receipts, business justification, and manager approval. Processing typically takes 5-7 business days. Need help with a specific expense category?",
        "Our expense policy covers travel, meals, and business-related purchases. Use the company credit card when possible, or submit for reimbursement through the finance portal. For policy questions, contact the finance team at ext. 9012."
      ];
      return expenseResponses[Math.floor(Math.random() * expenseResponses.length)];
    }
    
    // Office/Facilities responses
    if (lowerInput.includes('office') || lowerInput.includes('room') || lowerInput.includes('booking') || lowerInput.includes('meeting') || lowerInput.includes('facilities')) {
      const officeResponses = [
        "Meeting rooms can be booked through our room reservation system at rooms.company.com or via Outlook. Conference rooms are available on floors 2-4, with AV equipment in most rooms. For facilities issues, contact facilities@company.com or ext. 4567.",
        "Office resources include meeting rooms, phone booths, and collaboration spaces. Book rooms in advance through the calendar system. For catering, supplies, or maintenance requests, reach out to our facilities team.",
        "Our office facilities include hot desks, meeting rooms, kitchen areas, and wellness rooms. The facilities team manages bookings, maintenance, and office supplies. They're located on the ground floor or reachable at facilities@company.com."
      ];
      return officeResponses[Math.floor(Math.random() * officeResponses.length)];
    }
    
    // IT/Technical responses
    if (lowerInput.includes('it') || lowerInput.includes('computer') || lowerInput.includes('software') || lowerInput.includes('password') || lowerInput.includes('technical')) {
      const itResponses = [
        "For IT support, contact our helpdesk at it-support@company.com or call ext. 1234. Common issues include password resets, software installations, and hardware problems. We also have a self-service portal at it.company.com for quick fixes.",
        "Technical support is available Mon-Fri, 8 AM - 6 PM. For urgent issues, call the IT hotline. Our team handles everything from basic troubleshooting to new equipment requests. Submit tickets through the IT service portal for tracking.",
        "IT services include helpdesk support, equipment provisioning, and system access. For password resets, use the self-service portal. For new software requests, submit through the IT portal with business justification. Emergency IT line: ext. 1911."
      ];
      return itResponses[Math.floor(Math.random() * itResponses.length)];
    }
    
    // Default response
    const defaultResponses = [
      "I'm here to help with internal company questions! I can assist with policies, access requests, contact information, HR processes, and more. Could you provide more details about what you're looking for?",
      "As your internal assistant, I can help you navigate company resources and processes. Whether you need policy information, want to request access, or need contact details, I'm here to guide you. What specific area can I assist with?",
      "I'd be happy to help! I specialize in internal company matters like HR policies, system access, contact directories, and process guidance. Could you tell me more about what you need assistance with?",
      "Great question! For the most accurate and up-to-date information, I recommend checking our internal wiki or contacting the relevant department directly. I can help you find the right resources or contacts. What specific information are you seeking?"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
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
        className="flex-1 p-6 custom-scrollbar messages-area-enhanced"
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
                  <div className={`avatar-container ${
                    message.sender === 'assistant' 
                      ? 'avatar-assistant' 
                      : 'avatar-user'
                  }`}>
                    {message.sender === 'assistant' ? (
                      <div className="h-8 w-8 rounded-lg bg-bcg-blue/10 flex items-center justify-center">
                        <ImageWithFallback 
                          src={gracieImage} 
                          alt="Gracie AI" 
                          className="h-6 w-6 object-contain"
                        />
                      </div>
                    ) : (
                      <User className="h-5 w-5" />
                    )}
                  </div>
                </div>
                <div className="flex-1 space-y-3 message-content-wrapper">
                  <div className="flex items-center space-x-3">
                    <span className="font-medium text-base text-adaptive message-sender">
                      {message.sender === 'assistant' ? 'GRACIE AI' : 'You'}
                    </span>
                    <span className="text-sm text-adaptive-muted message-timestamp">
                      {message.timestamp}
                    </span>
                  </div>
                  <div className={`message-bubble-enhanced ${
                    message.sender === 'assistant' ? 'bubble-assistant' : 'bubble-user'
                  }`}>
                    <p className="whitespace-pre-wrap text-adaptive leading-relaxed message-text">
                      {message.content}
                    </p>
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
                        <ThumbsUp className="h-3 w-3 mr-1" />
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
              </div>
            </div>
          ))}

          {/* Enhanced Typing Indicator */}
          {isTyping && (
            <div className="typing-indicator-container">
              <div className="flex space-x-4">
                <div className="flex-shrink-0">
                  <div className="avatar-container avatar-assistant">
                    <div className="h-8 w-8 rounded-lg bg-bcg-blue/10 flex items-center justify-center">
                      <ImageWithFallback 
                        src={gracieImage} 
                        alt="Gracie AI" 
                        className="h-6 w-6 object-contain"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className="font-medium text-base text-adaptive">GRACIE AI</span>
                    <span className="text-sm text-bcg-blue typing-status">typing...</span>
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

      {/* Enhanced Input Area */}
      <div className="input-area-enhanced">
        <div className="max-w-4xl mx-auto">
          <div className="flex space-x-4 items-end input-container-enhanced">
            <div className="flex-1">
              <Textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about policies, request access, find contacts, or get help with processes..."
                className="textarea-enhanced"
                disabled={isTyping || isSubmitting}
                rows={3}
              />
            </div>
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isTyping || isSubmitting}
              className="btn-send-enhanced"
            >
              <Send className={`h-5 w-5 ${isSubmitting ? 'animate-pulse' : ''}`} />
            </Button>
          </div>
          <div className="mt-4 text-sm text-adaptive-muted help-text-enhanced">
            GRACIE helps with internal company resources and processes. Press Enter to send, Shift+Enter for new line.
            <span className="ml-2 help-feature">• Can't find what you need? Use "Report issue" to get help.</span>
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