'use client';
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, RefreshCw, Timer } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

export function PomodoroTimer() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient || !isActive) return;

    let interval: NodeJS.Timeout | null = null;
    interval = setInterval(() => {
      if (seconds > 0) {
        setSeconds((s) => s - 1);
      } else if (minutes > 0) {
        setMinutes((m) => m - 1);
        setSeconds(59);
      } else {
        clearInterval(interval!);
        setIsActive(false);
        // You can add a sound or notification here
        // Maybe switch to a break timer
      }
    }, 1000);
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds, minutes, isClient]);

  const toggle = () => {
    setIsActive(!isActive);
  };

  const reset = () => {
    setMinutes(25);
    setSeconds(0);
    setIsActive(false);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon">
          <Timer className="h-5 w-5" />
        </Button>
      </PopoverTrigger>
      {isClient && (
         <PopoverContent className="w-auto p-4">
         <div className="flex flex-col items-center space-y-4">
           <div className="text-5xl font-mono font-bold text-foreground">
             {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
           </div>
           <div className="flex space-x-2">
             <Button onClick={toggle} size="icon">
               {isActive ? <Pause /> : <Play />}
             </Button>
             <Button onClick={reset} variant="secondary" size="icon">
               <RefreshCw />
             </Button>
           </div>
         </div>
       </PopoverContent>
      )}
    </Popover>
  );
}
