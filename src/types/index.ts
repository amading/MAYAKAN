export type MessageRole = "user" | "assistant";
export type ChatStatus = "idle" | "thinking" | "online";
export type ModelId = "gpt-4o" | "gpt-3.5" | "local-ai" | "custom-agent";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface Chat {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  messages: Message[];
}

export interface Model {
  id: ModelId;
  name: string;
  description: string;
  badge?: string;
}

export interface AgentInstruction {
  id: string;
  label: string;
  content: string;
  enabled: boolean;
}

export interface MemoryItem {
  id: string;
  content: string;
  createdAt: Date;
}

export interface ToolItem {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  icon: string;
}

export interface LogEntry {
  id: string;
  type: "info" | "success" | "error" | "warning";
  message: string;
  timestamp: Date;
}
