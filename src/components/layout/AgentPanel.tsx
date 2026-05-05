import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Toggle } from "@/components/ui/toggle";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Brain,
  Wrench,
  Bot,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Info,
  AlertTriangle,
  Clock,
  X,
} from "lucide-react";
import { AGENT_INSTRUCTIONS, MEMORY_ITEMS, TOOLS, LOGS } from "@/data/mockData";

const LOG_ICONS = {
  info: <Info className="size-3 text-blue-400 shrink-0 mt-0.5" />,
  success: <CheckCircle2 className="size-3 text-green-400 shrink-0 mt-0.5" />,
  error: <AlertCircle className="size-3 text-red-400 shrink-0 mt-0.5" />,
  warning: <AlertTriangle className="size-3 text-amber-400 shrink-0 mt-0.5" />,
};

interface AgentPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AgentPanel({ isOpen, onClose }: AgentPanelProps) {
  const [instructions, setInstructions] = useState(AGENT_INSTRUCTIONS);
  const [tools, setTools] = useState(TOOLS);
  const [isAutoMode, setIsAutoMode] = useState(true);
  const [newInstruction, setNewInstruction] = useState("");

  const toggleInstruction = (id: string) => {
    setInstructions((prev) =>
      prev.map((i) => (i.id === id ? { ...i, enabled: !i.enabled } : i))
    );
  };

  const toggleTool = (id: string) => {
    setTools((prev) => prev.map((t) => (t.id === id ? { ...t, enabled: !t.enabled } : t)));
  };

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.aside
          key="agent-panel"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 320, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
          className="flex h-screen shrink-0 flex-col overflow-hidden border-l border-border/40 bg-sidebar"
          style={{ width: 320 }}
        >
          {/* Panel Header */}
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-border/40 px-4">
            <div className="flex items-center gap-2">
              <Brain className="size-4 text-primary" />
              <span className="text-sm font-semibold">Context</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="size-7 text-muted-foreground hover:text-foreground"
              onClick={onClose}
            >
              <X className="size-4" />
            </Button>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="agent" className="flex min-h-0 flex-1 flex-col">
            <TabsList className="mx-3 mt-3 h-8 shrink-0 bg-secondary">
              <TabsTrigger value="agent" className="h-6 flex-1 gap-1.5 text-xs">
                <Bot className="size-3" /> Agent
              </TabsTrigger>
              <TabsTrigger value="memory" className="h-6 flex-1 gap-1.5 text-xs">
                <Brain className="size-3" /> Memory
              </TabsTrigger>
              <TabsTrigger value="tools" className="h-6 flex-1 gap-1.5 text-xs">
                <Wrench className="size-3" /> Tools
              </TabsTrigger>
            </TabsList>

            {/* Agent Tab */}
            <TabsContent value="agent" className="mt-0 flex min-h-0 flex-1 flex-col px-3 pb-3 pt-3 gap-3">
              {/* Auto/Manual toggle */}
              <div className="flex items-center justify-between rounded-lg border border-border/60 bg-secondary p-3">
                <div>
                  <p className="text-xs font-medium">Execution Mode</p>
                  <p className="text-[10px] text-muted-foreground">
                    {isAutoMode ? "Agent runs automatically" : "Approve each step"}
                  </p>
                </div>
                <Toggle
                  pressed={isAutoMode}
                  onPressedChange={setIsAutoMode}
                  size="sm"
                  className={`h-7 px-2.5 text-xs ${isAutoMode ? "bg-primary/15 text-primary" : ""}`}
                >
                  {isAutoMode ? "Auto" : "Manual"}
                </Toggle>
              </div>

              {/* System Instructions */}
              <div className="flex flex-col gap-2">
                <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground/60">
                  Instructions
                </p>
                <ScrollArea className="max-h-36">
                  <div className="flex flex-col gap-1.5">
                    {instructions.map((inst) => (
                      <div
                        key={inst.id}
                        className={`flex items-start gap-2 rounded-lg border px-3 py-2 transition-colors ${
                          inst.enabled
                            ? "border-primary/30 bg-primary/5"
                            : "border-border/40 bg-secondary opacity-60"
                        }`}
                      >
                        <button
                          onClick={() => toggleInstruction(inst.id)}
                          className={`mt-0.5 size-3.5 rounded-full border-2 shrink-0 transition-colors ${
                            inst.enabled
                              ? "border-primary bg-primary"
                              : "border-muted-foreground"
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                            {inst.label}
                          </p>
                          <p className="text-xs leading-relaxed text-foreground/80">{inst.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>

              <Separator />

              {/* Add instruction */}
              <div className="flex flex-col gap-2">
                <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground/60">
                  Custom Instruction
                </p>
                <Textarea
                  value={newInstruction}
                  onChange={(e) => setNewInstruction(e.target.value)}
                  placeholder="Add a custom instruction for the agent..."
                  rows={3}
                  className="resize-none text-xs bg-secondary border-border/60"
                />
                <Button
                  size="sm"
                  className="w-full gap-1.5 bg-primary/10 text-primary hover:bg-primary/20 border-0 text-xs"
                  variant="outline"
                  onClick={() => {
                    if (newInstruction.trim()) {
                      setInstructions((prev) => [
                        ...prev,
                        {
                          id: `ai-${Date.now()}`,
                          label: "Custom",
                          content: newInstruction.trim(),
                          enabled: true,
                        },
                      ]);
                      setNewInstruction("");
                    }
                  }}
                >
                  <Plus className="size-3" />
                  Add Instruction
                </Button>
              </div>
            </TabsContent>

            {/* Memory Tab */}
            <TabsContent value="memory" className="mt-0 flex min-h-0 flex-1 flex-col px-3 pb-3 pt-3 gap-3">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground/60">
                  Stored Memories
                </p>
                <Badge variant="outline" className="h-4 px-1.5 text-[9px] border-border/60">
                  {MEMORY_ITEMS.length} items
                </Badge>
              </div>
              <ScrollArea className="flex-1">
                <div className="flex flex-col gap-2">
                  {MEMORY_ITEMS.map((mem) => (
                    <div
                      key={mem.id}
                      className="group flex items-start gap-2 rounded-lg border border-border/40 bg-secondary p-3 transition-colors hover:border-border/60"
                    >
                      <Brain className="size-3.5 text-primary shrink-0 mt-0.5" />
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <p className="text-xs leading-relaxed text-foreground/90">{mem.content}</p>
                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground/60">
                          <Clock className="size-2.5" />
                          {mem.createdAt.toLocaleDateString()}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-5 shrink-0 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            {/* Tools Tab */}
            <TabsContent value="tools" className="mt-0 flex min-h-0 flex-1 flex-col px-3 pb-3 pt-3 gap-3">
              {/* Tools list */}
              <div className="flex flex-col gap-2">
                <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground/60">
                  Available Tools
                </p>
                {tools.map((tool) => (
                  <div
                    key={tool.id}
                    className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors ${
                      tool.enabled ? "border-primary/30 bg-primary/5" : "border-border/40 bg-secondary"
                    }`}
                  >
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="text-xs font-medium">{tool.name}</p>
                      <p className="text-[10px] text-muted-foreground">{tool.description}</p>
                    </div>
                    <Toggle
                      pressed={tool.enabled}
                      onPressedChange={() => toggleTool(tool.id)}
                      size="sm"
                      className={`h-6 w-10 p-0 ${tool.enabled ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""}`}
                    >
                      <span className="text-[9px]">{tool.enabled ? "ON" : "OFF"}</span>
                    </Toggle>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Logs */}
              <div className="flex flex-col gap-2 flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground/60">
                    Execution Logs
                  </p>
                  <div className="size-1.5 rounded-full bg-green-500 animate-pulse" />
                </div>
                <ScrollArea className="flex-1 max-h-48">
                  <div className="flex flex-col gap-1.5 rounded-lg border border-border/40 bg-[#0a0a0f] p-2.5 font-mono">
                    {LOGS.map((log) => (
                      <div key={log.id} className="flex items-start gap-1.5">
                        {LOG_ICONS[log.type]}
                        <span className="text-[10px] leading-relaxed text-muted-foreground/80">
                          {log.message}
                        </span>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </TabsContent>
          </Tabs>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
