'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Send, X, Bot, User, Mic } from 'lucide-react';
import { cn } from '@/lib/utils';
import { createTaskFromText } from '@/ai/flows/create-task-from-text';
import type { Task, Priority } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';


interface Message {
  text: string;
  sender: 'user' | 'bot';
}

export interface ChatbotProps {
    isOpen: boolean;
    onAddTask: (
      task: Omit<Task, 'id' | 'completed' | 'subtasks' | 'streak'>
    ) => void;
    toggleChatbot: () => void;
  }

export function ChatbotWidget({ isOpen, onAddTask, toggleChatbot }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hello! I'm your AI assistant. How can I help you today? You can say things like 'Remind me to buy groceries tomorrow at 6 PM'.",
      sender: 'bot',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth',
        });
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (inputValue.trim() === '') return;

    const userMessage: Message = { text: inputValue, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsProcessing(true);

    try {
      const taskData = await createTaskFromText(inputValue);
      onAddTask({
        ...taskData,
        deadline: new Date(taskData.deadline),
      });

      const botResponse: Message = {
        text: `I've added "${taskData.title}" to your task list.`,
        sender: 'bot',
      };
      setMessages((prev) => [...prev, botResponse]);
    } catch (error) {
      console.error('Failed to create task from text:', error);
      const errorResponse: Message = {
        text: "I'm sorry, I had trouble understanding that. Could you please try again?",
        sender: 'bot',
      };
      setMessages((prev) => [...prev, errorResponse]);
      toast({
        variant: 'destructive',
        title: 'Chatbot Error',
        description: 'Could not create task from your message.',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Card className="w-96 h-[32rem] flex flex-col shadow-2xl rounded-xl">
        <CardHeader className="flex flex-row items-center justify-between bg-primary text-primary-foreground p-4">
          <div className="flex items-center gap-3">
            <Bot className="h-6 w-6" />
            <CardTitle className="text-lg">TaskFlow Assistant</CardTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={toggleChatbot} className="h-8 w-8 hover:bg-primary/80">
            <X className="h-5 w-5" />
          </Button>
        </CardHeader>
        <CardContent className="flex-1 p-0">
          <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex items-end gap-2',
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {message.sender === 'bot' && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        <Bot className="h-5 w-5"/>
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-[75%] rounded-2xl px-4 py-2 text-sm',
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground rounded-br-none'
                        : 'bg-muted rounded-bl-none'
                    )}
                  >
                    {message.text}
                  </div>
                  {message.sender === 'user' && (
                     <Avatar className="h-8 w-8">
                        <AvatarFallback>
                            <User className="h-5 w-5"/>
                        </AvatarFallback>
                     </Avatar>
                  )}
                </div>
              ))}
               {isProcessing && (
                <div className="flex justify-start items-end gap-2">
                   <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        <Bot className="h-5 w-5"/>
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-muted rounded-2xl rounded-bl-none px-4 py-2 text-sm">
                        <div className="flex items-center gap-2">
                            <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse delay-0" />
                            <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse delay-150" />
                            <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse delay-300" />
                        </div>
                    </div>
                </div>
               )}
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="p-4 border-t">
          <div className="flex w-full items-center space-x-2">
            <Input
              id="message"
              placeholder="Type your message..."
              className="flex-1"
              autoComplete="off"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !isProcessing && handleSendMessage()}
              disabled={isProcessing}
            />
            <Button type="submit" size="icon" onClick={handleSendMessage} disabled={isProcessing}>
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
            {/* Optional: Voice input button */}
            {/* <Button size="icon" variant="ghost">
                <Mic className="h-4 w-4" />
                <span className="sr-only">Use microphone</span>
            </Button> */}
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
