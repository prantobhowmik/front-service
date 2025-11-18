"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../../components/ui/card";
import { ScrollArea } from "../../components/ui/scroll-area";
import { sendMessage } from "../../lib/sendMessage";

type Message = {
  id: number;
  user: string;
  content: string;
  isMe?: boolean;
};


export default function Chat() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [input, setInput] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const lastMsgRef = React.useRef<HTMLDivElement>(null);
  const [isTyping, setIsTyping] = React.useState(false);

  React.useEffect(() => {
    if (lastMsgRef.current) {
      lastMsgRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const text = input;
    setInput("");

    const userMessage: Message = {
      id: Date.now(),
      user: "Me",
      content: text,
      isMe: true,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setIsTyping(true);

    // AI message placeholder
    const aiId = Date.now() + 1;
    let aiText = "";

    setMessages((prev) => [
      ...prev,
      {
        id: aiId,
        user: "AI",
        content: "",
        isMe: false,
      },
    ]);

    try {
      const stream = sendMessage([
        ...messages.map((m) => ({
          role: m.isMe ? "user" : "assistant",
          content: m.content,
        })),
        { role: "user", content: text },
      ]);

      for await (const chunk of stream) {
        aiText += chunk;

        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiId ? { ...m, content: aiText } : m
          )
        );
      }
    } catch (error) {
      console.error("Stream error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 3,
          user: "AI",
          content: "⚠️ Error: Could not fetch response.",
          isMe: false,
        },
      ]);
    }

    setIsLoading(false);
    setIsTyping(false);
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Chat</CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        <ScrollArea className="h-80 p-4">
          <div ref={scrollRef} className="flex flex-col gap-4 h-full overflow-y-auto">
            {messages.map((msg, idx) => (
              <div
                key={msg.id}
                ref={idx === messages.length - 1 ? lastMsgRef : undefined}
                className={`flex items-end gap-2 ${
                  msg.isMe ? "justify-end" : "justify-start"
                }`}
              >
                {!msg.isMe && (
                  <Avatar className="w-8 h-8 border border-black rounded-full">
                    <AvatarImage
                      src="https://github.com/evilrabbit.png"
                      alt="@evilrabbit"
                    />
                  </Avatar>
                )}

                <div
                  className={`rounded-lg px-3 py-2 text-sm ${
                    msg.isMe
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex items-end gap-2">
                <Avatar className="w-8 h-8">
                  <AvatarImage
                      src="https://github.com/evilrabbit.png"
                      alt="@evilrabbit"
                    />
                </Avatar>
                <div className="rounded-lg px-3 py-2 text-sm bg-muted text-muted-foreground animate-pulse">
                  Typing...
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>

      <CardFooter>
        <form
          className="flex w-full gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!isLoading) handleSend();
          }}
        >
          <Input
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading}>
            Send
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
