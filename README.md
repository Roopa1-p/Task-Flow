# TaskFlow AI

TaskFlow AI is a smart task management application designed to help you organize your life with the power of artificial intelligence. It features a modern, intuitive interface and a powerful AI assistant to streamline your workflow.

## ✨ Features

- **Intuitive Task Management**: Easily create, view, and manage your tasks.
- **AI-Powered Chatbot**: Create tasks using natural language. Just tell the chatbot what you need to do.
- **Smart Scheduling**: Let the AI automatically reschedule overdue tasks for you.
- **AI Subtask Suggestions**: Break down large tasks into smaller, manageable steps with AI-driven suggestions.
- **Habit Tracking**: Build good habits with integrated tracking for daily and weekly goals.
- **Calendar View**: See your week at a glance and plan your schedule effectively.
- **Pomodoro Timer**: Stay focused and productive with a built-in Pomodoro timer.
- **Customizable Theme**: Switch between light, dark, and system themes to match your preference.
- **User Profile**: Personalize your experience by updating your profile information.

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **AI/Generative**: [Google AI - Genkit](https://firebase.google.com/docs/genkit)
- **UI**: [React](https://react.dev/), [ShadCN UI](https://ui.shadcn.com/), [Tailwind CSS](https://tailwindcss.com/)
- **State Management**: React Hooks & Context API
- **Linting/Formatting**: ESLint

## 📦 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation & Setup

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/taskflow-ai.git
    cd taskflow-ai
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up environment variables**:
    Create a `.env` file in the root of the project and add your Google AI API key:
    ```
    GEMINI_API_KEY=your_google_ai_api_key
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:9002`.

## 🤖 Genkit AI Flows

This project uses Genkit to power its AI features. The flows are located in `src/ai/flows/`.

- **`create-task-from-text.ts`**: Parses natural language to create new tasks via the chatbot.
- **`auto-suggest-subtasks.ts`**: Suggests subtasks for a given task description.
- **`auto-reschedule-overdue-tasks.ts`**: Intelligently reschedules tasks that are past their deadline.

To run the Genkit development server for testing and debugging flows:
```bash
npm run genkit:dev
```

## 📄 License

This project is open-source and available for use.