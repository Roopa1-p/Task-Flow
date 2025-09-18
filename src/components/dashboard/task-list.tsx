import type { Task } from '@/lib/types';
import { TaskItem } from './task-item';
import { Card } from '@/components/ui/card';

interface TaskListProps {
  tasks: Task[];
  onToggleCompletion: (taskId: string) => void;
}

export function TaskList({ tasks, onToggleCompletion }: TaskListProps) {
  const upcomingTasks = tasks
    .filter((task) => !task.completed)
    .sort((a, b) => a.deadline.getTime() - b.deadline.getTime());
  const completedTasks = tasks
    .filter((task) => task.completed)
    .sort((a, b) => b.deadline.getTime() - a.deadline.getTime());

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-headline font-bold mb-4">Upcoming</h2>
        <div className="grid gap-4">
          {upcomingTasks.length > 0 ? (
            upcomingTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleCompletion={onToggleCompletion}
              />
            ))
          ) : (
            <Card className="flex items-center justify-center p-10 bg-card/50">
              <p className="text-muted-foreground">
                No upcoming tasks. Well done!
              </p>
            </Card>
          )}
        </div>
      </div>

      {completedTasks.length > 0 && (
        <div>
          <h2 className="text-2xl font-headline font-bold mb-4">Completed</h2>
          <div className="grid gap-4 opacity-70">
            {completedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleCompletion={onToggleCompletion}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
