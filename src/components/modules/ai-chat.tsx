"use client";

import * as React from "react";
import {
  Bot,
  Lightbulb,
  Mic,
  PackageSearch,
  Send,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageContainer } from "@/components/shared/page-container";
import { PageHeader } from "@/components/shared/page-header";
import { cn } from "@/lib/utils";

type Message = { id: string; role: "user" | "assistant"; text: string };

const suggestedQuestions = [
  "How much did I sell today?",
  "Which products need restocking?",
  "Who owes me money?",
  "What are my best-selling products?",
];

const insights = [
  {
    icon: TrendingUp,
    title: "Sales up 12.5%",
    text: "Weekend sales are driving growth.",
    tone: "bg-success/10 text-success",
  },
  {
    icon: PackageSearch,
    title: "3 low-stock items",
    text: "Maggi, Surf Excel and Dettol.",
    tone: "bg-orange/15 text-[#b96a1f]",
  },
  {
    icon: Wallet,
    title: "₹4,890 in dues",
    text: "Across 3 customers.",
    tone: "bg-brand-light text-[#8a6d00]",
  },
];

const initialMessages: Message[] = [
  {
    id: "m0",
    role: "assistant",
    text: "Hi! I'm DUKANO AI. Ask me about your sales, stock, customers or business performance. I'll answer using your shop's data.",
  },
];

function generateReply(question: string): string {
  const query = question.toLowerCase();
  if (query.includes("sell") || query.includes("sale")) {
    return "You've made ₹18,400 in sales today across 62 bills, up 12.5% from yesterday. UPI is your most-used payment method at 58% of transactions.";
  }
  if (query.includes("restock") || query.includes("stock") || query.includes("low")) {
    return "Three products need restocking: Maggi 2-Minute Noodles (8 left), Surf Excel Easy Wash (12 left) and Dettol Handwash (5 left). I'd suggest reordering at least 40 units of each before the weekend.";
  }
  if (query.includes("owe") || query.includes("due") || query.includes("money")) {
    return "You have ₹4,890 in outstanding customer dues. Amit Patel owes ₹3,200, Rahul Sharma ₹1,240 and Sneha Iyer ₹450. Amit's balance is the oldest — following up today is recommended.";
  }
  if (query.includes("best") || query.includes("top") || query.includes("product")) {
    return "Your best sellers this month are Amul Milk 1L (412 units, ₹30,488), Tata Salt 1kg (356 units, ₹9,968) and Coca-Cola 750ml (288 units, ₹11,520).";
  }
  if (query.includes("profit")) {
    return "Your gross profit this month is ₹46,200 on ₹1,84,400 in sales — a healthy 25.1% margin. Your best margin comes from the Dairy and Personal Care categories.";
  }
  return "Here's a quick snapshot: sales are up 12.5% this week, you have 3 low-stock products, and ₹4,890 in customer dues. Ask me about sales, stock, dues or best sellers for more detail.";
}

export function AiChat() {
  const [messages, setMessages] = React.useState<Message[]>(initialMessages);
  const [input, setInput] = React.useState("");
  const [thinking, setThinking] = React.useState(false);
  const endRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;
    const userMessage: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setThinking(true);

    window.setTimeout(() => {
      const reply: Message = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: generateReply(trimmed),
      };
      setMessages((current) => [...current, reply]);
      setThinking(false);
    }, 700);
  }

  return (
    <PageContainer>
      <PageHeader
        title="DUKANO AI"
        description="Your intelligent business assistant — ask anything about your shop."
        breadcrumb="Insights / DUKANO AI"
        actions={<Badge variant="purple">Beta</Badge>}
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Card className="flex h-[600px] flex-col overflow-hidden">
          <div className="flex items-center gap-2.5 border-b border-line bg-brand-light/50 px-4 py-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-brand text-[#202124]">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[13px] font-bold text-ink">DUKANO AI</p>
              <p className="text-[11px] text-ink-soft">
                Powered by your shop data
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
                    "max-w-[80%] rounded-md px-3.5 py-2.5 text-[13px] leading-relaxed",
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
            <div ref={endRef} />
          </div>

          <div className="border-t border-line p-3">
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
                placeholder="Ask DUKANO AI anything..."
                className="h-11 flex-1 rounded-md border border-line bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-soft/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Voice input"
              >
                <Mic className="h-4 w-4" />
              </Button>
              <Button type="submit" size="icon" aria-label="Send message">
                <Send className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-1.5 text-center text-[10px] text-ink-soft">
              AI answers may include estimates. Verify important figures against
              actual records.
            </p>
          </div>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader className="flex-row items-center gap-2">
              <Lightbulb className="h-4 w-4 text-[#8a6d00]" />
              <CardTitle>Suggested questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {suggestedQuestions.map((question) => (
                <button
                  key={question}
                  onClick={() => send(question)}
                  className="w-full rounded-sm border border-line bg-canvas p-2.5 text-left text-[12px] font-medium text-ink transition-colors hover:border-brand hover:bg-brand-light/40 dark:hover:bg-white/5"
                >
                  {question}
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Live insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {insights.map((insight) => (
                <div
                  key={insight.title}
                  className="flex items-start gap-2.5 rounded-sm border border-line bg-canvas p-2.5"
                >
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-sm",
                      insight.tone,
                    )}
                  >
                    <insight.icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] font-bold text-ink">
                      {insight.title}
                    </p>
                    <p className="text-[11px] text-ink-soft">{insight.text}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
}
