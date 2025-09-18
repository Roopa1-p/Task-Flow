import type { Task } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { addDays, format, startOfWeek, isToday } from 'date-fns';
import { cn } from '@/lib/utils';

export function CalendarView({ tasks }: { tasks: Task[] }) {
  const weekStartsOn = 1; // Monday
  const today = new Date();
  const weekStart = startOfWeek(today, { weekStartsOn });
  const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(weekStart, i));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">This Week's Schedule</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-7 gap-1">
        {weekDays.map((day) => (
          <div
            key={day.toString()}
            className={cn(
              'border rounded-lg p-2 min-h-[200px] flex flex-col gap-2',
              isToday(day) ? 'bg-primary/5 border-primary/20' : 'bg-secondary/50'
            )}
          >
            <div className='text-center'>
              <p className="font-bold">{format(day, 'EEE')}</p>
              <p className="text-sm text-muted-foreground">{format(day, 'd')}</p>
            </div>
            <div className="space-y-1 overflow-y-auto">
              {tasks
                .filter(
                  (task) =>
                    format(task.deadline, 'yyyy-MM-dd') ===
                    format(day, 'yyyy-MM-dd')
                )
                .map((task) => (
                  <div
                    key={task.id}
                    className="bg-primary/10 p-2 rounded-md text-xs"
                  >
                    <p className="font-medium text-primary">{task.title}</p>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
