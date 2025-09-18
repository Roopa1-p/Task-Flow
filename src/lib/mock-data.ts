import type { Task } from './types';

export const mockTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Finalize Q3 report',
    description: 'Gather all data from sales and marketing teams and compile the quarterly report.',
    deadline: new Date(new Date().setDate(new Date().getDate() + 2)),
    priority: 'high',
    completed: false,
    subtasks: [
      { id: 'sub-1-1', title: 'Get sales data', completed: true },
      { id: 'sub-1-2', title: 'Get marketing data', completed: false },
      { id: 'sub-1-3', title: 'Write summary', completed: false },
    ],
  },
  {
    id: 'task-2',
    title: 'Morning workout',
    description: '30-minute cardio session.',
    deadline: new Date(new Date().setDate(new Date().getDate() + 1)),
    priority: 'medium',
    completed: false,
    isHabit: true,
    habitType: 'daily',
    streak: 5,
    subtasks: [],
  },
  {
    id: 'task-3',
    title: 'Design new landing page',
    description: 'Create a new design for the landing page based on the new branding guidelines.',
    deadline: new Date(new Date().setDate(new Date().getDate() + 5)),
    priority: 'high',
    completed: false,
    subtasks: [],
  },
    {
    id: 'task-4',
    title: 'Book dentist appointment',
    description: 'Annual check-up.',
    deadline: new Date(new Date().setDate(new Date().getDate() - 1)), // Overdue
    priority: 'low',
    completed: false,
    subtasks: [],
  },
  {
    id: 'task-5',
    title: 'Weekly project sync',
    description: 'Sync with the team on project progress.',
    deadline: new Date(new Date().setDate(new Date().getDate() + 3)),
    priority: 'medium',
    completed: true,
    isHabit: true,
    habitType: 'weekly',
    streak: 12,
    subtasks: [],
  },
];
