import { config } from 'dotenv';
config();

import '@/ai/flows/auto-suggest-subtasks.ts';
import '@/ai/flows/auto-reschedule-overdue-tasks.ts';
import '@/ai/flows/create-task-from-text.ts';
