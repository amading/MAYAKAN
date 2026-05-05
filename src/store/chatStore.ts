import { create } from "zustand";
import type { Chat, ChatStatus, Message, ModelId } from "@/types";
import { MOCK_CHATS, MODELS } from "@/data/mockData";

const AI_RESPONSES = [
  "That's a great question! Let me break it down for you.\n\nThe concept you're asking about is fundamental to modern software development. Here's what you need to know:\n\n1. **First principle**: Start with the basics\n2. **Second principle**: Build incrementally\n3. **Third principle**: Test as you go\n\nWould you like me to elaborate on any of these points?",
  "I understand what you're looking for. Here's a concise explanation:\n\nThe key insight here is that **complexity emerges from simple rules**. When we apply this principle:\n\n```typescript\nconst result = data\n  .filter(item => item.active)\n  .map(item => transform(item))\n  .reduce((acc, item) => ({ ...acc, [item.id]: item }), {});\n```\n\nThis pattern is both readable and performant. Does this address your question?",
  "Excellent! Let me provide a comprehensive answer.\n\nThere are several approaches to consider:\n\n- **Option A**: Fast to implement, but limited scalability\n- **Option B**: More complex, but highly scalable\n- **Option C**: Balanced approach — usually the best choice\n\nI recommend **Option C** for most production scenarios. Here's why...",
  "Great point! The solution involves a few key components:\n\n```bash\nnpm install @penverse/core\n```\n\nThen configure your setup:\n\n```json\n{\n  \"model\": \"gpt-4o\",\n  \"temperature\": 0.7,\n  \"maxTokens\": 2048\n}\n```\n\nThis configuration gives you the best balance of creativity and accuracy.",
];

function generateId() {
  return Math.random().toString(36).slice(2, 9);
}

function getRandomResponse() {
  return AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
}

interface ChatStore {
  chats: Chat[];
  activeChatId: string | null;
  status: ChatStatus;
  isTyping: boolean;
  selectedModel: ModelId;
  isSidebarOpen: boolean;
  isAgentPanelOpen: boolean;

  setActiveChat: (id: string) => void;
  createNewChat: () => void;
  sendMessage: (content: string) => Promise<void>;
  deleteChat: (id: string) => void;
  renameChat: (id: string, title: string) => void;
  toggleSidebar: () => void;
  toggleAgentPanel: () => void;
  setSelectedModel: (model: ModelId) => void;
  stopGeneration: () => void;
  getActiveChat: () => Chat | undefined;
  getModelName: () => string;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  chats: MOCK_CHATS,
  activeChatId: MOCK_CHATS[0]?.id ?? null,
  status: "online",
  isTyping: false,
  selectedModel: "gpt-4o",
  isSidebarOpen: true,
  isAgentPanelOpen: true,

  setActiveChat: (id) => set({ activeChatId: id }),

  createNewChat: () => {
    const newChat: Chat = {
      id: `chat-${generateId()}`,
      title: "New Chat",
      lastMessage: "",
      timestamp: new Date(),
      messages: [],
    };
    set((state) => ({
      chats: [newChat, ...state.chats],
      activeChatId: newChat.id,
    }));
  },

  sendMessage: async (content: string) => {
    const { activeChatId, chats } = get();

    const userMessage: Message = {
      id: `msg-${generateId()}`,
      role: "user",
      content,
      timestamp: new Date(),
    };

    // If no active chat or the active chat doesn't exist, create one
    let chatId = activeChatId;
    if (!chatId || !chats.find((c) => c.id === chatId)) {
      const newChat: Chat = {
        id: `chat-${generateId()}`,
        title: content.slice(0, 40) + (content.length > 40 ? "..." : ""),
        lastMessage: content,
        timestamp: new Date(),
        messages: [userMessage],
      };
      set((state) => ({
        chats: [newChat, ...state.chats],
        activeChatId: newChat.id,
        isTyping: true,
        status: "thinking",
      }));
      chatId = newChat.id;
    } else {
      set((state) => ({
        chats: state.chats.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [...chat.messages, userMessage],
                lastMessage: content,
                timestamp: new Date(),
                title:
                  chat.title === "New Chat" && chat.messages.length === 0
                    ? content.slice(0, 40) + (content.length > 40 ? "..." : "")
                    : chat.title,
              }
            : chat
        ),
        isTyping: true,
        status: "thinking",
      }));
    }

    // Simulate AI response with delay
    const delay = 1500 + Math.random() * 1000;
    await new Promise((resolve) => setTimeout(resolve, delay));

    const { isTyping } = get();
    if (!isTyping) return; // Was stopped

    const aiMessage: Message = {
      id: `msg-${generateId()}`,
      role: "assistant",
      content: getRandomResponse(),
      timestamp: new Date(),
    };

    set((state) => ({
      chats: state.chats.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages: [...chat.messages, aiMessage],
              lastMessage: aiMessage.content.slice(0, 80) + "...",
              timestamp: new Date(),
            }
          : chat
      ),
      isTyping: false,
      status: "online",
    }));
  },

  deleteChat: (id) =>
    set((state) => {
      const remaining = state.chats.filter((c) => c.id !== id);
      return {
        chats: remaining,
        activeChatId:
          state.activeChatId === id ? (remaining[0]?.id ?? null) : state.activeChatId,
      };
    }),

  renameChat: (id, title) =>
    set((state) => ({
      chats: state.chats.map((c) => (c.id === id ? { ...c, title } : c)),
    })),

  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

  toggleAgentPanel: () => set((state) => ({ isAgentPanelOpen: !state.isAgentPanelOpen })),

  setSelectedModel: (model) => set({ selectedModel: model }),

  stopGeneration: () => set({ isTyping: false, status: "online" }),

  getActiveChat: () => {
    const { chats, activeChatId } = get();
    return chats.find((c) => c.id === activeChatId);
  },

  getModelName: () => {
    const { selectedModel } = get();
    return MODELS.find((m) => m.id === selectedModel)?.name ?? "GPT-4o";
  },
}));
