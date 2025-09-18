'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Bell, CheckCircle, MessageCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PomodoroTimer } from '@/components/dashboard/pomodoro-timer';
import Link from 'next/link';
import { ThemeToggle } from '../theme-toggle';
import type { ChatbotProps } from '@/components/chatbot/chatbot-widget';

export function AppHeader({ toggleChatbot }: Pick<ChatbotProps, 'toggleChatbot'>) {
  const notifications = [
    {
      id: 1,
      title: 'Task Completed',
      description: 'You have successfully completed "Finalize Q3 report".',
    },
    {
      id: 2,
      title: 'Task Overdue',
      description: '"Book dentist appointment" is overdue.',
    },
    {
      id: 3,
      title: 'New Streak',
      description: 'You have a 5-day streak for "Morning workout".',
    },
  ];

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="relative flex-1">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search tasks..."
          className="w-full rounded-lg bg-secondary pl-8 md:w-[200px] lg:w-[300px]"
        />
      </div>
      <div className="flex items-center gap-4">
        <PomodoroTimer />
        <ThemeToggle />
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          onClick={toggleChatbot}
        >
          <MessageCircle className="h-5 w-5" />
          <span className="sr-only">Toggle Chatbot</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Bell className="h-5 w-5" />
              <span className="sr-only">Toggle notifications</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.map((notification) => (
              <DropdownMenuItem key={notification.id} className="flex items-start gap-3">
                <CheckCircle className="h-4 w-4 mt-1 text-primary" />
                <div className="grid gap-0.5">
                  <p className="font-medium">{notification.title}</p>
                  <p className="text-xs text-muted-foreground">{notification.description}</p>
                </div>
              </DropdownMenuItem>
            ))}
             <DropdownMenuSeparator />
             <DropdownMenuItem className='justify-center text-sm text-muted-foreground'>
                No new notifications
             </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src="https://picsum.photos/seed/avatar/40/40"
                  alt="User"
                  data-ai-hint="person avatar"
                />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/profile">Profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/settings">Settings</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
