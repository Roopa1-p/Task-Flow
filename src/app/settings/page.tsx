'use client';

import { AppLayout } from '@/components/layout/app-layout';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';

export default function SettingsPage() {
  const { toast } = useToast();

  const handleSaveChanges = () => {
    toast({
      title: 'Settings Saved',
      description: 'Your new settings have been applied.',
    });
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold font-headline">Settings</h1>

        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>
              Manage how you receive notifications from TaskFlow AI.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-lg border">
              <div>
                <Label htmlFor="task-reminders" className="font-medium">
                  Task Reminders
                </Label>
                <p className="text-sm text-muted-foreground">
                  Receive reminders for upcoming and overdue tasks.
                </p>
              </div>
              <Switch id="task-reminders" defaultChecked />
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg border">
              <div>
                <Label htmlFor="habit-streaks" className="font-medium">
                  Habit Streaks
                </Label>
                <p className="text-sm text-muted-foreground">
                  Get notified about your habit streaks and progress.
                </p>
              </div>
              <Switch id="habit-streaks" defaultChecked />
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg border">
              <div>
                <Label htmlFor="ai-suggestions" className="font-medium">
                  AI Suggestions
                </Label>
                <p className="text-sm text-muted-foreground">
                  Allow AI to send you suggestions and tips.
                </p>
              </div>
              <Switch id="ai-suggestions" />
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </CardFooter>
        </Card>
      </div>
    </AppLayout>
  );
}
