'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/layout/app-layout';
import { DashboardClient } from '@/components/dashboard/dashboard-client';
import { ChatbotWidget } from '@/components/chatbot/chatbot-widget';
import type { Task } from '@/lib/types';
import { mockTasks } from '@/lib/mock-data';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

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
  
  const toggleChatbot = () => {
    setIsChatbotOpen(prevState => !prevState);
  };

  return (
    <AppLayout toggleChatbot={toggleChatbot}>
      <DashboardClient tasks={tasks} setTasks={setTasks} onAddTask={handleAddTask} />
      <ChatbotWidget
        isOpen={isChatbotOpen}
        onAddTask={handleAddTask}
        toggleChatbot={toggleChatbot}
      />
    </AppLayout>
  );
}
