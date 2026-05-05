import { motion } from "framer-motion";
import { Sparkles, Zap, Code2, Globe } from "lucide-react";

const SUGGESTION_CARDS = [
  {
    icon: Code2,
    title: "Write code",
    description: "Debug, refactor, or generate code in any language",
    prompt: "Help me write a React custom hook for data fetching",
  },
  {
    icon: Zap,
    title: "Explain concepts",
    description: "Break down complex topics into simple explanations",
    prompt: "Explain how async/await works in JavaScript",
  },
  {
    icon: Globe,
    title: "Research & summarize",
    description: "Analyze data and summarize lengthy content",
    prompt: "Summarize the key differences between REST and GraphQL",
  },
  {
    icon: Sparkles,
    title: "Creative writing",
    description: "Draft emails, docs, or creative content",
    prompt: "Write a professional email to request a project extension",
  },
];

interface EmptyStateProps {
  onSuggestionClick: (prompt: string) => void;
}

export function EmptyState({ onSuggestionClick }: EmptyStateProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      {/* Logo area */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mb-8 flex flex-col items-center gap-4"
      >
        <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
          <Sparkles className="size-8 text-primary" />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-semibold tracking-tight">How can I help you?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Ask anything, or pick a suggestion below to get started
          </p>
        </div>
      </motion.div>

      {/* Suggestion cards grid */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
        className="grid w-full max-w-2xl grid-cols-1 gap-2 sm:grid-cols-2"
      >
        {SUGGESTION_CARDS.map((card, i) => (
          <motion.button
            key={card.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 + i * 0.07 }}
            onClick={() => onSuggestionClick(card.prompt)}
            className="group flex cursor-pointer items-start gap-3 rounded-xl border border-border/60 bg-card p-4 text-left transition-all duration-200 hover:border-primary/40 hover:bg-accent hover:shadow-sm"
          >
            <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <card.icon className="size-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{card.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">{card.description}</p>
            </div>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
