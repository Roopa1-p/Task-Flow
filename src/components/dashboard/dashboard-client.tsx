'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TaskList } from '@/components/dashboard/task-list';
import { CalendarView } from '@/components/dashboard/calendar-view';
import { Button } from '@/components/ui/button';
import { PlusCircle, Wand2 } from 'lucide-react';
import { AddTaskDialog } from '@/components/dashboard/add-task-dialog';
import type { Task } from '@/lib/types';
import { mockTasks } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { autoRescheduleOverdueTasks } from '@/ai/flows/auto-reschedule-overdue-tasks';

export function DashboardClient() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [isRescheduling, setIsRescheduling] = useState(false);
  const { toast } = useToast();

  const handleAddTask = (
    newTaskData: Omit<Task, 'id' | 'completed' | 'subtasks' | 'streak'>
  ) => {
    const taskToAdd: Task = {
      ...newTaskData,
      id: `task-${Date.now()}`,
      completed: false,
      subtasks: [],
      streak: newTaskData.isHabit ? 0 : undefined,
    };
    setTasks((prevTasks) => [taskToAdd, ...prevTasks]);
  };

  const toggleTaskCompletion = (taskId: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleAiReschedule = async () => {
    setIsRescheduling(true);
    const overdueTasks = tasks.filter(
      (task) => !task.completed && new Date(task.deadline) < new Date()
    );
    if (overdueTasks.length === 0) {
      toast({
        title: 'No overdue tasks',
        description: 'All your tasks are on schedule!',
      });
      setIsRescheduling(false);
      return;
    }

    try {
      toast({
        title: 'AI is at work!',
        description: 'Rescheduling overdue tasks...',
      });
      const rescheduled = await autoRescheduleOverdueTasks(
        overdueTasks.map((t) => ({
          id: t.id,
          title: t.title,
          description: t.description,
          deadline: t.deadline.toISOString(),
          priority: t.priority,
          estimatedTime: 30, // Mock estimated time
        }))
      );

      setTasks((currentTasks) => {
        const newTasks = [...currentTasks];
        rescheduled.forEach((rescheduledTask) => {
          const taskIndex = newTasks.findIndex((t) => t.id === rescheduledTask.id);
          if (taskIndex > -1) {
            newTasks[taskIndex].deadline = new Date(rescheduledTask.newDeadline);
          }
        });
        return newTasks;
      });
      toast({
        title: 'Tasks Rescheduled!',
        description: 'Your overdue tasks have been rescheduled by the AI.',
      });
    } catch (e) {
      console.error('AI Rescheduling failed', e);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: 'Could not reschedule tasks.',
      });
    } finally {
      setIsRescheduling(false);
    }
  };

  return (
    <>
      <Tabs defaultValue="tasks" className="flex-1">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <TabsList>
            <TabsTrigger value="tasks">My Tasks</TabsTrigger>
            <TabsTrigger value="calendar">Calendar</TabsTrigger>
          </TabsList>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={handleAiReschedule}
              disabled={isRescheduling}
            >
              <Wand2 className="mr-2 h-4 w-4" />
              {isRescheduling ? 'Rescheduling...' : 'AI Reschedule'}
            </Button>
            <Button onClick={() => setIsAddTaskOpen(true)}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Task
            </Button>
          </div>
        </div>
        <TabsContent value="tasks">
          <TaskList tasks={tasks} onToggleCompletion={toggleTaskCompletion} />
        </TabsContent>
        <TabsContent value="calendar">
          <CalendarView tasks={tasks} />
        </TabsContent>
      </Tabs>
      <AddTaskDialog
        isOpen={isAddTaskOpen}
        onOpenChange={setIsAddTaskOpen}
        onAddTask={handleAddTask}
      />
    </>
  );
}
