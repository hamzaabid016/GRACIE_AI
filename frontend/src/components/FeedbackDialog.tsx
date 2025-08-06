import React, { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { AlertTriangle, MessageSquare, Send, X, Star } from 'lucide-react';

interface FeedbackDialogProps {
  isOpen: boolean;
  onClose: () => void;
  messageContent?: string;
  userEmail: string;
}

export function FeedbackDialog({ isOpen, onClose, messageContent, userEmail }: FeedbackDialogProps) {
  const [feedbackType, setFeedbackType] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackType || !subject || !description) return;
    try {
      const backendBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL;
      const response = await fetch(`${backendBaseUrl}/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          feedback_type: feedbackType,
          priority,
          subject,
          description,
          user_email:userEmail,
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }
    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Reset form and close after showing success
      setTimeout(() => {
        setIsSubmitted(false);
        setFeedbackType('');
        setSubject('');
        setDescription('');
        setPriority('medium');
        onClose();
      }, 2000);
    }, 1500);
  }
    catch (error) {
      console.error('Error submitting feedback:', error);
      alert('Something went wrong while submitting your feedback.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setFeedbackType('');
    setSubject('');
    setDescription('');
    setPriority('medium');
    setIsSubmitted(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={resetAndClose}>
      <DialogContent className="feedback-dialog max-w-2xl max-h-[90vh] overflow-y-auto">
        {!isSubmitted ? (
          <>
            {/* Enhanced Header */}
            <div className="feedback-header p-6 -mx-6 -mt-6 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-12 w-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <DialogTitle className="text-2xl font-medium text-white">Report Issue or Get Help</DialogTitle>
                    <p className="text-white/80 text-base mt-1">We're here to help improve your GRACIE experience</p>
                  </div>
                </div>
                {/*<Button*/}
                {/*  variant="ghost"*/}
                {/*  size="sm"*/}
                {/*  onClick={resetAndClose}*/}
                {/*  className="h-8 w-8 p-0 text-white hover:bg-white/20"*/}
                {/*>*/}
                {/*  <X className="h-4 w-4" />*/}
                {/*</Button>*/}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {messageContent && (
                <div className="p-4 bg-accent rounded-lg border-l-4 border-bcg-orange">
                  <Label className="text-sm font-medium text-adaptive mb-2 block">Related Message:</Label>
                  <p className="text-sm text-adaptive-muted italic line-clamp-3">{messageContent}</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="feedback-type" className="text-base font-medium text-adaptive">Issue Type *</Label>
                  <Select value={feedbackType} onValueChange={setFeedbackType} required>
                    <SelectTrigger id="feedback-type" className="h-12 border-2 hover:border-bcg-orange/50 focus:border-bcg-orange">
                      <SelectValue placeholder="Select issue type" className={"text-bcg-orange"}/>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="incorrect-response">Incorrect or Unhelpful Response</SelectItem>
                      <SelectItem value="technical-issue">Technical Problem</SelectItem>
                      <SelectItem value="access-request">Need System Access</SelectItem>
                      <SelectItem value="policy-question">Policy or Process Question</SelectItem>
                      <SelectItem value="feature-request">Feature Request</SelectItem>
                      <SelectItem value="general-feedback">General Feedback</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority" className="text-base font-medium text-adaptive">Priority</Label>
                  <Select value={priority} onValueChange={setPriority}>
                    <SelectTrigger id="priority" className="h-12  border-2 hover:border-bcg-orange/50 focus:border-bcg-orange">
                      <SelectValue className={"text-bcg-orange"}/>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">
                        <div className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                          <span>Low - General feedback</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="medium">
                        <div className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
                          <span>Medium - Standard issue</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="high">
                        <div className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-orange-500 rounded-full"></div>
                          <span>High - Urgent assistance needed</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="critical">
                        <div className="flex items-center space-x-2">
                          <div className="h-2 w-2 bg-red-500 rounded-full"></div>
                          <span>Critical - Blocking work</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-base font-medium text-adaptive">Subject *</Label>
                <Input
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief description of the issue"
                  className="h-12 text-adaptive border-2 hover:border-bcg-orange/50 focus:border-bcg-orange"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-base font-medium text-adaptive">Description *</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Please provide details about the issue, what you expected to happen, and any steps you've already tried..."
                  className="min-h-[120px] text-adaptive border-2 hover:border-bcg-orange/50 focus:border-bcg-orange resize-none"
                  required
                />
              </div>

              <div className="bg-accent/50 p-4 rounded-lg border border-border">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-bcg-orange mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-adaptive">Your submission will be sent to:</p>
                    <ul className="text-sm text-adaptive-muted mt-1 space-y-1">
                      <li>• IT Support Team (for technical issues)</li>
                      <li>• HR Team (for policy questions)</li>
                      <li>• GRACIE Development Team (for AI improvements)</li>
                    </ul>
                    <p className="text-xs text-adaptive-muted mt-2">
                      Response time: Usually within 2-4 hours during business hours
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetAndClose}
                  className="flex-1 h-12 text-adaptive border-2 hover:border-bcg-orange/50"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={!feedbackType || !subject || !description || isSubmitting}
                  className="flex-1 h-12 font-medium shadow-medium"
                  style={{
                    backgroundColor: '#FF4D24',
                    color: '#ffffff',
                    border: 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSubmitting) {
                      e.currentTarget.style.backgroundColor = '#e6441f';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSubmitting) {
                      e.currentTarget.style.backgroundColor = '#FF4D24';
                    }
                  }}
                >
                  {isSubmitting ? (
                    <div className="flex items-center space-x-2">
                      <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Submitting...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Send className="h-4 w-4" />
                      <span>Submit Report</span>
                    </div>
                  )}
                </Button>
              </div>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="mx-auto h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Star className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-medium text-adaptive mb-2">Report Submitted Successfully!</h3>
            <p className="text-adaptive-muted">
              Your report has been sent to the appropriate team. You should receive a response within 2-4 hours during business hours.
            </p>
            <div className="mt-6 p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
              <p className="text-sm text-green-700 dark:text-green-300">
                📧 A confirmation email has been sent to <strong>{userEmail}</strong>
              </p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
