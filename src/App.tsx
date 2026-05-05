import { useEffect, useState, useCallback } from "react";
import { useChatStore } from "@/store/chatStore";
import { Sidebar } from "@/components/layout/Sidebar";
import { HeaderBar } from "@/components/layout/HeaderBar";
import { AgentPanel } from "@/components/layout/AgentPanel";
import { MessageList } from "@/components/chat/MessageList";
import { InputBox } from "@/components/input/InputBox";

const MOBILE_BREAKPOINT = 768;

export default function App() {
  const {
    isSidebarOpen,
    isAgentPanelOpen,
    isTyping,
    toggleSidebar,
    toggleAgentPanel,
    sendMessage,
    stopGeneration,
    getActiveChat,
  } = useChatStore();

  const [isMobile, setIsMobile] = useState(() => window.innerWidth < MOBILE_BREAKPOINT);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const handler = () => {
      const mobile = window.innerWidth < MOBILE_BREAKPOINT;
      setIsMobile(mobile);
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  const activeChat = getActiveChat();
  const messages = activeChat?.messages ?? [];

  const handleSend = useCallback(
    (content: string) => {
      void sendMessage(content);
    },
    [sendMessage]
  );

  const handleRegenerate = useCallback(() => {
    // Trigger regeneration by re-sending the last user message
    const lastUserMsg = [...messages].reverse().find((m) => m.role === "user");
    if (lastUserMsg) {
      void sendMessage(lastUserMsg.content);
    }
  }, [messages, sendMessage]);

  const handleToggleSidebar = () => {
    if (isMobile) {
      setMobileSidebarOpen((prev) => !prev);
    } else {
      toggleSidebar();
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      {/* Sidebar */}
      <Sidebar
        isOpen={isMobile ? mobileSidebarOpen : isSidebarOpen}
        isMobile={isMobile}
        onToggle={toggleSidebar}
        onMobileClose={() => setMobileSidebarOpen(false)}
      />

      {/* Main chat area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <HeaderBar
          onToggleSidebar={handleToggleSidebar}
          onToggleAgentPanel={toggleAgentPanel}
          isMobile={isMobile}
        />

        <main className="relative flex flex-1 flex-col overflow-hidden">
          <MessageList
            messages={messages}
            isTyping={isTyping}
            onSuggestionClick={handleSend}
            onSendMessage={handleSend}
            onRegenerate={handleRegenerate}
          />

          <InputBox
            onSend={handleSend}
            onStop={stopGeneration}
            isTyping={isTyping}
            showChips={messages.length === 0}
          />
        </main>
      </div>

      {/* Agent panel (desktop only) */}
      {!isMobile && (
        <AgentPanel
          isOpen={isAgentPanelOpen}
          onClose={toggleAgentPanel}
        />
      )}
    </div>
  );
}
