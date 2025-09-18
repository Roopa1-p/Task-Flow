export type Priority = 'low' | 'medium' | 'high';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: Date;
  priority: Priority;
  completed: boolean;
  isHabit?: boolean;
  habitType?: 'daily' | 'weekly';
  streak?: number;
  subtasks: Subtask[];
}
