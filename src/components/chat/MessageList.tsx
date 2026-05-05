import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { ChatBubble } from "./ChatBubble";
import { TypingIndicator } from "./TypingIndicator";
import { EmptyState } from "./EmptyState";
import { ScrollToBottom } from "./ScrollToBottom";
import type { Message } from "@/types";

interface MessageListProps {
  messages: Message[];
  isTyping: boolean;
  onSuggestionClick: (prompt: string) => void;
  onSendMessage: (content: string) => void;
  onRegenerate: () => void;
}

export function MessageList({
  messages,
  isTyping,
  onSuggestionClick,
  onRegenerate,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const scrollToBottom = useCallback((smooth = true) => {
    bottomRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "instant" });
  }, []);

  // Auto-scroll on new messages / typing
  useEffect(() => {
    if (!showScrollBtn) {
      scrollToBottom(false);
    }
  }, [messages, isTyping, showScrollBtn, scrollToBottom]);

  // Detect scroll position
  const handleScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBtn(distanceFromBottom > 200);
  }, []);

  if (messages.length === 0 && !isTyping) {
    return (
      <div className="flex flex-1 flex-col overflow-hidden">
        <EmptyState onSuggestionClick={onSuggestionClick} />
      </div>
    );
  }

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex flex-1 flex-col overflow-y-auto scrollbar-thin py-4"
      >
        <AnimatePresence initial={false}>
          {messages.map((message, index) => (
            <ChatBubble
              key={message.id}
              message={message}
              isLast={index === messages.length - 1}
              onRegenerate={message.role === "assistant" ? onRegenerate : undefined}
            />
          ))}
        </AnimatePresence>

        <AnimatePresence>{isTyping && <TypingIndicator />}</AnimatePresence>

        <div ref={bottomRef} className="h-2" />
      </div>

      <ScrollToBottom
        visible={showScrollBtn}
        onClick={() => {
          setShowScrollBtn(false);
          scrollToBottom();
        }}
      />
    </div>
  );
}
