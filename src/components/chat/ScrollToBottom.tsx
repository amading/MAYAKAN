import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ScrollToBottomProps {
  visible: boolean;
  onClick: () => void;
}

export function ScrollToBottom({ visible, onClick }: ScrollToBottomProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 8 }}
          transition={{ duration: 0.15 }}
          className="absolute bottom-24 right-1/2 translate-x-1/2 z-10"
        >
          <Button
            size="sm"
            onClick={onClick}
            className="rounded-full shadow-lg shadow-black/40 bg-secondary border border-border hover:bg-accent gap-1.5 pr-3 text-foreground"
          >
            <ChevronDown className="size-3.5" />
            <span className="text-xs">Scroll to bottom</span>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
