import type { Chat, Model, AgentInstruction, MemoryItem, ToolItem, LogEntry } from "@/types";

export const MODELS: Model[] = [
  { id: "gpt-4o", name: "GPT-4o", description: "Most capable model", badge: "Latest" },
  { id: "gpt-3.5", name: "GPT-3.5 Turbo", description: "Fast and efficient" },
  { id: "local-ai", name: "Local AI", description: "Privacy-first, runs locally", badge: "Beta" },
  { id: "custom-agent", name: "Custom Agent", description: "Your configured agent" },
];

export const PROMPT_SUGGESTIONS = [
  "Explain quantum computing in simple terms",
  "Write a Python web scraper",
  "Help me debug this TypeScript error",
  "Create a marketing email template",
  "Summarize this article for me",
  "Generate a SQL query for analytics",
];

const now = new Date();
const hoursAgo = (h: number) => new Date(now.getTime() - h * 60 * 60 * 1000);

export const MOCK_CHATS: Chat[] = [
  {
    id: "chat-1",
    title: "React Performance Optimization",
    lastMessage: "You can use React.memo and useMemo to prevent unnecessary re-renders...",
    timestamp: hoursAgo(0.5),
    messages: [
      {
        id: "msg-1",
        role: "user",
        content: "How can I optimize my React application for better performance?",
        timestamp: hoursAgo(1),
      },
      {
        id: "msg-2",
        role: "assistant",
        content: `Great question! Here are the key strategies for optimizing React performance:

## 1. Memoization

Use \`React.memo\` for components and \`useMemo\`/\`useCallback\` for expensive computations:

\`\`\`tsx
const ExpensiveComponent = React.memo(({ data }: { data: Data[] }) => {
  const processedData = useMemo(() => 
    data.map(item => transform(item)), 
    [data]
  );
  
  return <DataList items={processedData} />;
});
\`\`\`

## 2. Code Splitting

Use dynamic imports to reduce initial bundle size:

\`\`\`tsx
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <Suspense fallback={<Skeleton />}>
      <HeavyComponent />
    </Suspense>
  );
}
\`\`\`

## 3. Virtualization

For long lists, use virtualization libraries like \`@tanstack/virtual\`:

\`\`\`tsx
import { useVirtualizer } from '@tanstack/react-virtual';
\`\`\`

These optimizations can significantly improve your app's performance. Want me to dive deeper into any of these?`,
        timestamp: hoursAgo(0.9),
      },
      {
        id: "msg-3",
        role: "user",
        content: "Can you show me more about code splitting with React Router?",
        timestamp: hoursAgo(0.5),
      },
      {
        id: "msg-4",
        role: "assistant",
        content: `Absolutely! Here's how to implement code splitting with React Router v6:

\`\`\`tsx
import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Skeleton } from '@/components/ui/skeleton';

// Lazy load route components
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));
const Settings = lazy(() => import('./pages/Settings'));

function App() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Suspense>
  );
}
\`\`\`

This ensures each page is only loaded when the user navigates to it, dramatically reducing initial load time.`,
        timestamp: hoursAgo(0.3),
      },
    ],
  },
  {
    id: "chat-2",
    title: "TypeScript Generic Patterns",
    lastMessage: "Generics allow you to create reusable components that work with any type...",
    timestamp: hoursAgo(3),
    messages: [
      {
        id: "msg-5",
        role: "user",
        content: "Teach me advanced TypeScript generic patterns",
        timestamp: hoursAgo(3),
      },
      {
        id: "msg-6",
        role: "assistant",
        content: `Here are the most powerful TypeScript generic patterns:

## Conditional Types

\`\`\`typescript
type IsArray<T> = T extends any[] ? true : false;
type Flatten<T> = T extends Array<infer Item> ? Item : T;
\`\`\`

## Mapped Types

\`\`\`typescript
type Partial<T> = { [K in keyof T]?: T[K] };
type Required<T> = { [K in keyof T]-?: T[K] };
type Readonly<T> = { readonly [K in keyof T]: T[K] };
\`\`\`

## Template Literal Types

\`\`\`typescript
type EventName<T extends string> = \`on\${Capitalize<T>}\`;
type ClickHandler = EventName<'click'>; // 'onClick'
\`\`\``,
        timestamp: hoursAgo(2.8),
      },
    ],
  },
  {
    id: "chat-3",
    title: "Database Schema Design",
    lastMessage: "For a multi-tenant SaaS, you typically have two approaches...",
    timestamp: hoursAgo(24),
    messages: [],
  },
  {
    id: "chat-4",
    title: "Build a REST API with Node.js",
    lastMessage: "Here's a production-ready Express setup with TypeScript...",
    timestamp: hoursAgo(48),
    messages: [],
  },
  {
    id: "chat-5",
    title: "CSS Grid vs Flexbox",
    lastMessage: "Use Grid for 2D layouts and Flexbox for 1D layouts...",
    timestamp: hoursAgo(72),
    messages: [],
  },
];

export const AGENT_INSTRUCTIONS: AgentInstruction[] = [
  { id: "ai-1", label: "Tone", content: "Be concise and professional. Use technical language.", enabled: true },
  { id: "ai-2", label: "Format", content: "Always use markdown with code examples when relevant.", enabled: true },
  { id: "ai-3", label: "Language", content: "Respond in English only.", enabled: false },
];

export const MEMORY_ITEMS: MemoryItem[] = [
  { id: "m-1", content: "User prefers TypeScript over JavaScript", createdAt: hoursAgo(48) },
  { id: "m-2", content: "User is building a React SaaS application", createdAt: hoursAgo(24) },
  { id: "m-3", content: "User uses Tailwind CSS for styling", createdAt: hoursAgo(12) },
  { id: "m-4", content: "Preferred response format: markdown with code blocks", createdAt: hoursAgo(6) },
];

export const TOOLS: ToolItem[] = [
  { id: "t-1", name: "Web Search", description: "Search the web for real-time information", enabled: true, icon: "Globe" },
  { id: "t-2", name: "Code Interpreter", description: "Execute Python code in a sandbox", enabled: true, icon: "Terminal" },
  { id: "t-3", name: "File Analysis", description: "Analyze uploaded documents and files", enabled: false, icon: "FileText" },
  { id: "t-4", name: "Image Generation", description: "Generate images with DALL-E", enabled: false, icon: "Image" },
];

export const LOGS: LogEntry[] = [
  { id: "l-1", type: "info", message: "Connecting to GPT-4o model...", timestamp: hoursAgo(0.1) },
  { id: "l-2", type: "success", message: "Model loaded successfully (512ms)", timestamp: hoursAgo(0.09) },
  { id: "l-3", type: "info", message: "Processing user message (156 tokens)", timestamp: hoursAgo(0.08) },
  { id: "l-4", type: "success", message: "Response generated (842 tokens, 1.2s)", timestamp: hoursAgo(0.07) },
  { id: "l-5", type: "warning", message: "Context window at 68% capacity", timestamp: hoursAgo(0.05) },
];
