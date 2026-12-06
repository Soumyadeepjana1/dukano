"use client";

import * as React from "react";
import {
  Bot,
  ListChecks,
  PackageSearch,
  Send,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { aiAgents, type AiAgent } from "@/lib/advanced-data";
import { cn } from "@/lib/utils";

const agentIcons: Record<string, LucideIcon> = {
  sales: TrendingUp,
  inventory: PackageSearch,
  finance: Wallet,
  customer: Users,
  operations: ListChecks,
};

const toneStyles: Record<AiAgent["tone"], string> = {
  brand: "bg-brand-light text-[#8a6d00]",
  teal: "bg-teal/10 text-teal",
  success: "bg-success/10 text-success",
  orange: "bg-orange/15 text-[#b96a1f]",
  purple: "bg-[#7C6BFF]/10 text-[#7C6BFF]",
};

type Message = { id: string; role: "user" | "assistant"; text: string };

function greeting(agent: AiAgent): Message {
  return {
    id: `g-${agent.id}`,
    role: "assistant",
    text: `Hi, I'm your ${agent.name}. ${agent.summary} Ask me anything.`,
  };
}

export function AiAgentsView() {
  const [selectedId, setSelectedId] = React.useState(aiAgents[0].id);
  const [messagesByAgent, setMessagesByAgent] = React.useState<
    Record<string, Message[]>
  >(() =>
    Object.fromEntries(aiAgents.map((agent) => [agent.id, [greeting(agent)]])),
  );
  const [input, setInput] = React.useState("");
  const [thinking, setThinking] = React.useState(false);

  const selected = aiAgents.find((agent) => agent.id === selectedId) ?? aiAgents[0];
  const messages = messagesByAgent[selected.id];

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;
    setInput("");
    setMessagesByAgent((current) => ({
      ...current,
      [selected.id]: [
        ...current[selected.id],
        { id: `u-${Date.now()}`, role: "user", text: trimmed },
      ],
    }));
    setThinking(true);
    window.setTimeout(() => {
      setMessagesByAgent((current) => ({
        ...current,
        [selected.id]: [
          ...current[selected.id],
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: selected.reply,
          },
        ],
      }));
      setThinking(false);
    }, 650);
  }

  return (
    <PageContainer>
      <PageHeader
        title="AI Agents"
        description="Five specialised assistants for sales, stock, finance, customers and operations."
        breadcrumb="Intelligence / AI Agents"
        actions={<Badge variant="purple">5 agents online</Badge>}
      />

      <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
        <div className="space-y-2.5">
          {aiAgents.map((agent) => {
            const Icon = agentIcons[agent.id] ?? Bot;
            const active = agent.id === selectedId;
            return (
              <button
                key={agent.id}
                onClick={() => setSelectedId(agent.id)}
                className={cn(
                  "flex w-full items-start gap-3 rounded-md border p-3.5 text-left transition-all",
                  active
                    ? "border-brand bg-brand-light/40 shadow-card dark:bg-brand/10"
                    : "border-line bg-surface hover:border-brand/50",
                )}
              >
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-sm",
                    toneStyles[agent.tone],
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-bold text-ink">
                    {agent.name}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-ink-soft">
                    {agent.role}
                  </span>
                </span>
              </button>
            );
          })}

          <Card className="border-0 bg-[#202124] text-white dark:bg-[#181b21]">
            <CardContent className="p-4">
              <p className="text-[11px] font-bold uppercase tracking-wide text-brand">
                Safety rule
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-white/70">
                Agents never execute payments, delete records or message
                customers without your explicit approval.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="flex h-[620px] flex-col overflow-hidden">
          <div className="flex items-center gap-2.5 border-b border-line bg-brand-light/40 px-4 py-3">
            <span
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-sm",
                toneStyles[selected.tone],
              )}
            >
              {React.createElement(agentIcons[selected.id] ?? Bot, {
                className: "h-5 w-5",
              })}
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-ink">{selected.name}</p>
              <p className="truncate text-[11px] text-ink-soft">
                {selected.role}
              </p>
            </div>
            <span className="ml-auto flex items-center gap-1.5 text-[11px] font-semibold text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" /> Online
            </span>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex items-end gap-2",
                  message.role === "user" && "flex-row-reverse",
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                    message.role === "assistant"
                      ? "bg-brand text-[#202124]"
                      : "bg-[#202124] text-white dark:bg-white dark:text-[#202124]",
                  )}
                >
                  {message.role === "assistant" ? (
                    <Bot className="h-4 w-4" />
                  ) : (
                    <span className="text-[10px] font-bold">You</span>
                  )}
                </span>
                <div
                  className={cn(
                    "max-w-[78%] rounded-md px-3.5 py-2.5 text-[13px] leading-relaxed",
                    message.role === "assistant"
                      ? "bg-canvas text-ink"
                      : "bg-brand text-[#202124]",
                  )}
                >
                  {message.text}
                </div>
              </div>
            ))}
            {thinking ? (
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-[#202124]">
                  <Bot className="h-4 w-4" />
                </span>
                <div className="flex gap-1 rounded-md bg-canvas px-3.5 py-3">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-soft [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-soft [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-soft" />
                </div>
              </div>
            ) : null}
          </div>

          <div className="border-t border-line p-3">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {selected.suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => send(suggestion)}
                  className="rounded-full border border-line bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink-soft transition-colors hover:border-brand hover:text-ink"
                >
                  {suggestion}
                </button>
              ))}
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={`Ask the ${selected.name}...`}
                className="h-11 flex-1 rounded-md border border-line bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-soft/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70"
              />
              <Button type="submit" size="icon" aria-label="Send">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}
