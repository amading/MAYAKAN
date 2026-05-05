import { useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { SendHorizonal, Paperclip, Mic, Square } from "lucide-react";
import { PromptChips } from "./PromptChips";

interface InputBoxProps {
  onSend: (message: string) => void;
  onStop: () => void;
  isTyping: boolean;
  disabled?: boolean;
  showChips?: boolean;
}

export function InputBox({ onSend, onStop, isTyping, showChips = true }: InputBoxProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = useCallback(() => {
    const trimmed = value.trim();
    if (!trimmed || isTyping) return;
    onSend(trimmed);
    setValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }, [value, isTyping, onSend]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, []);

  const handleChipSelect = useCallback(
    (prompt: string) => {
      onSend(prompt);
    },
    [onSend]
  );

  const canSend = value.trim().length > 0;

  return (
    <div className="border-t border-border/40 bg-background px-4 py-3">
      {/* Prompt chips */}
      <AnimatePresence>
        {showChips && !isTyping && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <PromptChips onSelect={handleChipSelect} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input container */}
      <div className="relative flex items-end gap-2 rounded-2xl border border-border/60 bg-secondary p-3 transition-all duration-200 focus-within:border-primary/40 focus-within:ring-1 focus-within:ring-primary/20">
        {/* Attach file */}
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="size-8 shrink-0 text-muted-foreground hover:text-foreground"
                type="button"
              >
                <Paperclip className="size-4" />
              </Button>
            }
          />
          <TooltipContent side="top" className="text-xs">Attach file</TooltipContent>
        </Tooltip>

        {/* Textarea */}
        <Textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything..."
          rows={1}
          className="scrollbar-hidden min-h-[36px] max-h-[200px] flex-1 resize-none border-0 bg-transparent p-0 text-sm shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/50"
        />

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-1">
          {/* Voice */}
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-8 text-muted-foreground hover:text-foreground"
                  type="button"
                >
                  <Mic className="size-4" />
                </Button>
              }
            />
            <TooltipContent side="top" className="text-xs">Voice input</TooltipContent>
          </Tooltip>

          {/* Send / Stop */}
          <AnimatePresence mode="wait">
            {isTyping ? (
              <motion.div
                key="stop"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        size="icon"
                        onClick={onStop}
                        className="size-8 bg-destructive hover:bg-destructive/80 text-white"
                        type="button"
                      >
                        <Square className="size-3.5 fill-current" />
                      </Button>
                    }
                  />
                  <TooltipContent side="top" className="text-xs">Stop generating</TooltipContent>
                </Tooltip>
              </motion.div>
            ) : (
              <motion.div
                key="send"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        size="icon"
                        onClick={handleSend}
                        disabled={!canSend}
                        className="size-8 bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-40"
                        type="button"
                      >
                        <SendHorizonal className="size-4" />
                      </Button>
                    }
                  />
                  <TooltipContent side="top" className="text-xs">Send (Enter)</TooltipContent>
                </Tooltip>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Hint text */}
      <p className="mt-2 text-center text-[10px] text-muted-foreground/40">
        Enter to send · Shift+Enter for new line · PENVERSE AI may produce inaccurate information
      </p>
    </div>
  );
}
