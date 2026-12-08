
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  Bot,
  Send,
  Sparkles,
  User,
  RefreshCw,
  Trash2,
  AlertCircle,
  Zap,
  MessageSquare,
} from "lucide-react";

import api from "../services/api";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface AiAskResponse {
  answer: string;
  conversationId: string;
}

const suggestions = [
  "What is the total monthly token usage?",
  "Which engineer has the highest token consumption?",
  "Show me the engineers approaching their quota.",
  "Summarize the AI model usage.",
];

export default function Assistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [streaming, setStreaming] = useState(true);

  // One conversation ID, reused for every message in this chat.
  const conversationIdRef = useRef(
    `promptpulse-${Date.now()}-${Math.random().toString(36).slice(2)}`
  );

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  function addMessage(role: Message["role"], content: string) {
    const message: Message = {
      id: Date.now() + Math.random(),
      role,
      content,
      timestamp: new Date(),
    };

    setMessages((previous) => [...previous, message]);
  }

  // Classic request: POST /api/ai/ask
  async function sendClassicMessage(question: string) {
    const response = await api.post<AiAskResponse>("/ai/ask", {
      question,
      conversationId: conversationIdRef.current,
    });

    addMessage("assistant", response.data.answer);
  }

  // Streaming request: GET /api/ai/stream
  async function sendStreamingMessage(question: string) {
    const assistantId = Date.now() + Math.random();

    setMessages((previous) => [
      ...previous,
      {
        id: assistantId,
        role: "assistant",
        content: "",
        timestamp: new Date(),
      },
    ]);

    try {
      const params = new URLSearchParams({
        question,
        conversationId: conversationIdRef.current,
      });

      const response = await fetch(
        `http://localhost:8080/api/ai/stream?${params.toString()}`,
        {
          method: "GET",
          headers: {
            Accept: "text/event-stream",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Streaming HTTP error: ${response.status}`);
      }

      if (!response.body) {
        throw new Error("The response does not contain a readable stream.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let accumulated = "";
      let buffer = "";

      function updateAssistantMessage(content: string) {
        setMessages((previous) =>
          previous.map((message) =>
            message.id === assistantId
              ? { ...message, content }
              : message
          )
        );
      }

      function processEvent(event: string) {
        const dataLines = event
          .split(/\r?\n/)
          .filter((line) => line.startsWith("data:"));

        for (const line of dataLines) {
          const content = line.slice(5).replace(/^ /, "");

          if (content === "[DONE]") continue;

          accumulated += content;
          updateAssistantMessage(accumulated);
        }
      }

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split(/\r?\n\r?\n/);

        // Keep the incomplete event for the next chunk.
        buffer = events.pop() ?? "";

        for (const event of events) {
          processEvent(event);
        }
      }

      // Process remaining buffered data.
      buffer += decoder.decode();

      if (buffer.trim()) {
        processEvent(buffer);
      }

      if (!accumulated.trim()) {
        throw new Error("The AI returned an empty streaming response.");
      }
    } catch (err) {
      // Remove the incomplete assistant message before fallback.
      setMessages((previous) =>
        previous.filter((message) => message.id !== assistantId)
      );

      throw err;
    }
  }

  async function handleSend() {
    const question = input.trim();

    if (!question || loading) return;

    setError(null);
    setInput("");

    addMessage("user", question);
    setLoading(true);

    try {
      if (streaming) {
        try {
          await sendStreamingMessage(question);
        } catch (streamError) {
          console.warn(
            "Streaming failed. Trying classic endpoint...",
            streamError
          );

          await sendClassicMessage(question);
        }
      } else {
        await sendClassicMessage(question);
      }
    } catch (err: unknown) {
      console.error("AI request failed:", err);

      const message =
        err instanceof Error
          ? err.message
          : "Unknown error";

      setError(
        `Unable to get a response from the AI assistant. ${message}`
      );
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  function clearConversation() {
    if (loading) return;

    setMessages([]);
    setError(null);

    // A new conversation gets a new ID.
    conversationIdRef.current =
      `promptpulse-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  function useSuggestion(suggestion: string) {
    setInput(suggestion);
    inputRef.current?.focus();
  }

  return (
    <div className="flex h-full min-h-[650px] flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#60A5FA] text-white shadow-sm">
            <Bot size={24} />
          </div>

          <div>
            <h1 className="text-lg font-extrabold text-[#14213D]">
              PromptPulse AI
            </h1>

            <div className="mt-1 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              <span className="text-xs font-medium text-[#64748B]">
                AI Assistant
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-[#64748B]">
            <input
              type="checkbox"
              checked={streaming}
              onChange={(event) => setStreaming(event.target.checked)}
              disabled={loading}
              className="accent-[#2563EB]"
            />
            Streaming
          </label>

          <button
            type="button"
            onClick={clearConversation}
            disabled={loading || messages.length === 0}
            className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-[#64748B] transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 size={15} />
            Clear
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-6 overflow-y-auto bg-[#F8FAFC] p-5 sm:p-8">

        {/* Welcome */}
        {messages.length === 0 && (
          <div className="flex min-h-full flex-col items-center justify-center py-10 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
              <Sparkles size={32} />
            </div>

            <h2 className="text-2xl font-extrabold text-[#14213D]">
              How can I help you?
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-[#64748B]">
              Ask me about token consumption, engineers, quotas,
              AI models, and your PromptPulse platform.
            </p>

            <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => useSuggestion(suggestion)}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-4 text-left text-sm font-medium text-[#334155] transition hover:border-[#93C5FD] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                >
                  <div className="mb-2 text-[#2563EB]">
                    <MessageSquare size={17} />
                  </div>
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Conversation */}
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${
              message.role === "user"
                ? "flex-row-reverse"
                : "flex-row"
            }`}
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                message.role === "user"
                  ? "bg-[#DBEAFE] text-[#2563EB]"
                  : "bg-gradient-to-br from-[#2563EB] to-[#60A5FA] text-white"
              }`}
            >
              {message.role === "user" ? (
                <User size={19} />
              ) : (
                <Bot size={20} />
              )}
            </div>

            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm sm:max-w-[75%] ${
                message.role === "user"
                  ? "rounded-tr-sm bg-[#2563EB] text-white"
                  : "rounded-tl-sm border border-[#E2E8F0] bg-white text-[#334155]"
              }`}
            >
              <p className="whitespace-pre-wrap break-words text-sm leading-7">
                {message.content ||
                  (loading ? "Thinking..." : "")}
              </p>

              <p
                className={`mt-2 text-[10px] ${
                  message.role === "user"
                    ? "text-blue-100"
                    : "text-[#94A3B8]"
                }`}
              >
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}

        {/* Loading */}
        {loading &&
          messages[messages.length - 1]?.role === "user" && (
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                <Bot size={20} />
              </div>

              <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-[#E2E8F0] bg-white px-4 py-3">
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#2563EB]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#2563EB] [animation-delay:150ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-[#2563EB] [animation-delay:300ms]" />
                <span className="ml-1 text-xs text-[#64748B]">
                  AI is thinking...
                </span>
              </div>
            </div>
          )}

        <div ref={messagesEndRef} />
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 border-t border-red-100 bg-red-50 px-5 py-3 text-sm text-red-600">
          <AlertCircle size={17} />
          {error}
        </div>
      )}

      {/* Input */}
      <div className="border-t border-[#E2E8F0] bg-white p-4 sm:p-5">
        <div className="mx-auto flex max-w-4xl items-end gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2 transition focus-within:border-[#93C5FD] focus-within:ring-2 focus-within:ring-blue-100">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about your AI usage..."
            rows={1}
            disabled={loading}
            className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-3 text-sm text-[#334155] outline-none placeholder:text-[#94A3B8] disabled:opacity-60"
          />

          <button
            type="button"
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Send message"
          >
            {loading ? (
              <RefreshCw size={18} className="animate-spin" />
            ) : (
              <Send size={18} />
            )}
          </button>
        </div>

        <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-[#94A3B8]">
          <Zap size={12} className="text-[#2563EB]" />
          <span>
            Powered by Spring AI and Ollama · Press Enter to send
          </span>
        </div>
      </div>
    </div>
  );
}
