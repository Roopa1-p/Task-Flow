import { config } from 'dotenv';
config();

import '@/ai/flows/auto-suggest-subtasks.ts';
import '@/ai/flows/auto-reschedule-overdue-tasks.ts';