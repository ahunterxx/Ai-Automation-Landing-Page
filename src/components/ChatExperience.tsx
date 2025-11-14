"use client";

import { FormEvent, useMemo, useState } from "react";

type Message = {
  id: number;
  author: "assistant" | "user";
  text: string;
};

type ChatExperienceProps = {
  businessName: string;
  emoji: string;
};

export function ChatExperience({ businessName, emoji }: ChatExperienceProps) {
  const initialMessages = useMemo<Message[]>(
    () => [
      {
        id: 1,
        author: "assistant",
        text: `Hello! I'm your ${businessName} AI assistant. How can I help you today?`,
      },
    ],
    [businessName],
  );
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = (event?: FormEvent) => {
    event?.preventDefault();
    if (!input.trim()) {
      return;
    }
    const userMessage = {
      id: Date.now(),
      author: "user" as const,
      text: input.trim(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // TODO: Replace with n8n webhook request for live assistant responses.
    console.info("Send to n8n webhook", {
      business: businessName,
      message: userMessage.text,
    });
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="mt-6 flex flex-1 flex-col gap-4 rounded-3xl border border-[#dfe8ff] bg-[#fbfdff] px-4 py-6 sm:px-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.author === "assistant" ? "justify-start" : "justify-end"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-relaxed sm:text-base ${
                message.author === "assistant"
                  ? "bg-[#eaf1ff] text-[#1752d2]"
                  : "bg-[#1f5bff] text-white"
              }`}
            >
              {message.author === "assistant" && (
                <span className="mr-2">{emoji}</span>
              )}
              {message.text}
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSend}
        className="mt-4 flex items-center gap-3 rounded-3xl border border-[#dfe8ff] bg-white p-2 shadow-sm"
      >
        <input
          className="flex-1 bg-transparent text-base text-[#1c254c] outline-none placeholder:text-[#9aa6c7]"
          placeholder="Type your message..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <button
          type="submit"
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ccdaff] text-[#2741b8] transition hover:bg-[#b9cbff]"
          aria-label="Send message"
        >
          ✈️
        </button>
      </form>
    </div>
  );
}

