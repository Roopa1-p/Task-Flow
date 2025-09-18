'use client';

import type { Task } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { format, isPast } from 'date-fns';
import {
  Flame,
  Repeat,
  Calendar as CalendarIcon,
  Trash2,
  Edit,
} from 'lucide-react';
import { Button } from '../ui/button';

interface TaskItemProps {
  task: Task;
  onToggleCompletion: (taskId: string) => void;
}

const priorityMap = {
  high: { label: 'High', variant: 'destructive' as const },
  medium: { label: 'Medium', variant: 'secondary' as const },
  low: { label: 'Low', variant: 'outline' as const },
};

export function TaskItem({ task, onToggleCompletion }: TaskItemProps) {
  const isOverdue = !task.completed && isPast(task.deadline);

  return (
    <Card
      className={`transition-all group ${
        task.completed ? 'bg-card/60' : 'bg-card hover:shadow-md'
      }`}
    >
      <CardContent className="p-4 flex items-start gap-4">
        <Checkbox
          id={`task-${task.id}`}
          checked={task.completed}
          onCheckedChange={() => onToggleCompletion(task.id)}
          className="mt-1 h-5 w-5"
          aria-label={`Mark ${task.title} as ${
            task.completed ? 'incomplete' : 'complete'
          }`}
        />
        <div className="grid gap-1 flex-1">
          <div className="flex items-center justify-between">
            <label
              htmlFor={`task-${task.id}`}
              className={`font-medium cursor-pointer ${
                task.completed ? 'line-through text-muted-foreground' : ''
              }`}
            >
              {task.title}
            </label>
            <div className="flex items-center gap-2">
              {task.isHabit && task.streak !== undefined && task.streak > 0 && (
                <Badge variant="outline" className="flex items-center gap-1 border-orange-500/50 text-orange-600">
                  <Flame className="h-3 w-3" /> {task.streak} day streak
                </Badge>
              )}
              <Badge variant={priorityMap[task.priority].variant}>
                {priorityMap[task.priority].label}
              </Badge>
            </div>
          </div>
          {task.description && (
            <p className="text-sm text-muted-foreground">{task.description}</p>
          )}
          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4" />
              <span className={isOverdue ? 'text-destructive font-medium' : ''}>
                {format(task.deadline, 'MMM d, yyyy')}
                {isOverdue && ' (Overdue)'}
              </span>
            </div>
            {task.isHabit && (
              <div className="flex items-center gap-2">
                <Repeat className="h-4 w-4" />
                <span>{task.habitType}</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button variant="ghost" size="icon" className="h-7 w-7">
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7">
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
