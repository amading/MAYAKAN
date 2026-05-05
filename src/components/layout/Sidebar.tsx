import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Plus,
  Settings,
  LogOut,
  ChevronLeft,
  Sparkles,
  CreditCard,
  User,
  Bell,
} from "lucide-react";
import { SidebarItem } from "./SidebarItem";
import { useChatStore } from "@/store/chatStore";

interface SidebarProps {
  isOpen: boolean;
  isMobile: boolean;
  onToggle: () => void;
  onMobileClose: () => void;
}

function SidebarContent({
  onToggle,
  isCollapsed = false,
}: {
  onToggle?: () => void;
  isCollapsed?: boolean;
}) {
  const { chats, activeChatId, setActiveChat, createNewChat, deleteChat, renameChat } =
    useChatStore();

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div
        className={`flex h-14 shrink-0 items-center border-b border-border/40 px-3 ${
          isCollapsed ? "justify-center" : "justify-between"
        }`}
      >
        {!isCollapsed && (
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10">
              <Sparkles className="size-4 text-primary" />
            </div>
            <div>
              <span className="text-sm font-semibold tracking-tight">PENVERSE</span>
              <span className="ml-1 text-sm font-semibold tracking-tight text-primary">AI</span>
            </div>
          </div>
        )}
        {isCollapsed && (
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10">
            <Sparkles className="size-4 text-primary" />
          </div>
        )}
        {onToggle && !isCollapsed && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-7 text-muted-foreground hover:text-foreground"
                  onClick={onToggle}
                >
                  <ChevronLeft className="size-4" />
                </Button>
              }
            />
            <TooltipContent side="right" className="text-xs">Collapse</TooltipContent>
          </Tooltip>
        )}
      </div>

      {/* New Chat */}
      <div className="px-3 py-3">
        {isCollapsed ? (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  onClick={createNewChat}
                  className="w-full size-9 border-border/60 bg-secondary hover:bg-accent hover:border-primary/40"
                >
                  <Plus className="size-4" />
                </Button>
              }
            />
            <TooltipContent side="right" className="text-xs">New Chat</TooltipContent>
          </Tooltip>
        ) : (
          <Button
            variant="outline"
            onClick={createNewChat}
            className="w-full justify-start gap-2 border-border/60 bg-secondary text-sm hover:bg-accent hover:border-primary/40"
          >
            <Plus className="size-4 text-primary" />
            New Chat
          </Button>
        )}
      </div>

      {/* Chat history */}
      <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-2 scrollbar-thin">
        {!isCollapsed && (
          <p className="px-2 pb-1 text-[10px] font-medium uppercase tracking-widest text-muted-foreground/50">
            Recent
          </p>
        )}
        <AnimatePresence initial={false}>
          {chats.length === 0 ? (
            <div className="space-y-1.5 px-1 py-2">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-10 w-full rounded-lg opacity-50" />
              ))}
            </div>
          ) : (
            chats.map((chat) => (
              <SidebarItem
                key={chat.id}
                chat={chat}
                isActive={chat.id === activeChatId}
                isCollapsed={isCollapsed}
                onClick={() => setActiveChat(chat.id)}
                onDelete={deleteChat}
                onRename={renameChat}
              />
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="shrink-0 border-t border-border/40">
        <Separator className="opacity-0" />
        <div className="flex flex-col gap-0.5 px-2 py-3">
          {isCollapsed ? (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-full size-9 text-muted-foreground hover:text-foreground"
                  >
                    <Settings className="size-4" />
                  </Button>
                }
              />
              <TooltipContent side="right" className="text-xs">Settings</TooltipContent>
            </Tooltip>
          ) : (
            <>
              <Button
                variant="ghost"
                className="w-full justify-start gap-2 text-sm text-muted-foreground hover:text-foreground"
              >
                <Settings className="size-4" />
                Settings
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start gap-2 text-sm text-muted-foreground hover:text-destructive"
              >
                <LogOut className="size-4" />
                Sign out
              </Button>
            </>
          )}
        </div>

        {/* User profile */}
        <div className="border-t border-border/40 px-2 py-3">
          {isCollapsed ? (
            <Tooltip>
              <TooltipTrigger
                render={
                  <button className="flex w-full justify-center">
                    <Avatar className="size-8 border border-border">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                        EC
                      </AvatarFallback>
                    </Avatar>
                  </button>
                }
              />
              <TooltipContent side="right" className="text-xs">EC1 · Pro Plan</TooltipContent>
            </Tooltip>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2 transition-colors hover:bg-accent">
                    <Avatar className="size-8 border border-border">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                        EC
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex min-w-0 flex-1 flex-col text-left">
                      <span className="truncate text-xs font-medium">EC1</span>
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] text-muted-foreground">Pro Plan</span>
                        <Badge className="h-3.5 px-1 text-[8px] bg-primary/10 text-primary border-0">
                          PRO
                        </Badge>
                      </div>
                    </div>
                  </button>
                }
              />
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem>
                  <User className="mr-2 size-3.5" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CreditCard className="mr-2 size-3.5" />
                  Billing
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Bell className="mr-2 size-3.5" />
                  Notifications
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  <LogOut className="mr-2 size-3.5" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ isOpen, isMobile, onToggle, onMobileClose }: SidebarProps) {
  if (isMobile) {
    return (
      <Sheet open={isOpen} onOpenChange={(open) => !open && onMobileClose()}>
        <SheetContent side="left" className="w-64 border-r border-border/40 bg-sidebar p-0">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.aside
          key="sidebar"
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 256, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
          className="flex h-screen shrink-0 flex-col overflow-hidden border-r border-border/40 bg-sidebar"
          style={{ width: 256 }}
        >
          <SidebarContent onToggle={onToggle} />
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
