import { useChatStore } from "@/store/chatStore";
import { MODELS } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ChevronDown, PanelRight, Menu, Sparkles } from "lucide-react";
import type { ModelId } from "@/types";

interface HeaderBarProps {
  onToggleSidebar: () => void;
  onToggleAgentPanel: () => void;
  isMobile?: boolean;
}

const STATUS_COLORS = {
  online: "bg-green-500",
  thinking: "bg-amber-400 animate-pulse",
  idle: "bg-zinc-500",
};

const STATUS_LABELS = {
  online: "Online",
  thinking: "Thinking…",
  idle: "Idle",
};

export function HeaderBar({ onToggleSidebar, onToggleAgentPanel, isMobile }: HeaderBarProps) {
  const { status, selectedModel, setSelectedModel, getActiveChat } = useChatStore();
  const activeChat = getActiveChat();
  const currentModel = MODELS.find((m) => m.id === selectedModel);

  return (
    <div className="flex h-14 shrink-0 items-center justify-between border-b border-border/40 bg-background/80 px-4 backdrop-blur-sm">
      {/* Left: menu toggle + title */}
      <div className="flex items-center gap-3">
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="size-8 text-muted-foreground hover:text-foreground"
                onClick={onToggleSidebar}
              >
                <Menu className="size-4" />
              </Button>
            }
          />
          <TooltipContent side="bottom" className="text-xs">Toggle sidebar</TooltipContent>
        </Tooltip>

        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-primary" />
          <h1 className="max-w-[180px] truncate text-sm font-medium text-foreground">
            {activeChat?.title ?? "New Chat"}
          </h1>
        </div>
      </div>

      {/* Center: model selector + status */}
      <div className="flex items-center gap-3">
        {/* Status */}
        <div className="flex items-center gap-1.5">
          <span className={`size-1.5 rounded-full ${STATUS_COLORS[status]}`} />
          <span className="hidden sm:inline text-xs text-muted-foreground">{STATUS_LABELS[status]}</span>
        </div>

        {/* Model selector */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="outline"
                size="sm"
                className="h-8 gap-1.5 border-border/60 bg-secondary text-xs font-medium hover:bg-accent"
              >
                {currentModel?.name ?? "GPT-4o"}
                {currentModel?.badge && (
                  <Badge variant="outline" className="ml-1 h-4 px-1 text-[9px] border-primary/40 text-primary">
                    {currentModel.badge}
                  </Badge>
                )}
                <ChevronDown className="size-3 text-muted-foreground" />
              </Button>
            }
          />
          <DropdownMenuContent align="center" className="w-52">
            {MODELS.map((model) => (
              <DropdownMenuItem
                key={model.id}
                onClick={() => setSelectedModel(model.id as ModelId)}
                className={`flex flex-col items-start gap-0.5 py-2 ${
                  selectedModel === model.id ? "text-primary bg-primary/5" : ""
                }`}
              >
                <div className="flex items-center gap-2 w-full">
                  <span className="text-xs font-medium">{model.name}</span>
                  {model.badge && (
                    <Badge variant="outline" className="ml-auto h-4 px-1 text-[9px] border-primary/40 text-primary">
                      {model.badge}
                    </Badge>
                  )}
                </div>
                <span className="text-[10px] text-muted-foreground">{model.description}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Right: panel toggle */}
      {!isMobile && (
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="size-8 text-muted-foreground hover:text-foreground"
                onClick={onToggleAgentPanel}
              >
                <PanelRight className="size-4" />
              </Button>
            }
          />
          <TooltipContent side="bottom" className="text-xs">Toggle agent panel</TooltipContent>
        </Tooltip>
      )}
    </div>
  );
}
