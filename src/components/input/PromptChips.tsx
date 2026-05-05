import { motion } from "framer-motion";
import { PROMPT_SUGGESTIONS } from "@/data/mockData";

interface PromptChipsProps {
  onSelect: (prompt: string) => void;
}

export function PromptChips({ onSelect }: PromptChipsProps) {
  return (
    <div className="flex flex-wrap gap-2 px-4 pb-2">
      {PROMPT_SUGGESTIONS.map((suggestion, i) => (
        <motion.button
          key={suggestion}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, delay: i * 0.04 }}
          onClick={() => onSelect(suggestion)}
          className="group cursor-pointer rounded-full border border-border/60 bg-secondary px-3 py-1.5 text-xs text-muted-foreground transition-all duration-150 hover:border-primary/40 hover:bg-accent hover:text-foreground"
        >
          {suggestion}
        </motion.button>
      ))}
    </div>
  );
}
