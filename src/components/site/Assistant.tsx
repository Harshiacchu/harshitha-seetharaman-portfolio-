import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { ExternalLink, MessageCircle, X } from "lucide-react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { starterPrompts } from "@/data/knowledge";
import { profile } from "@/data/content";

type ChatAction = { title: string; description: string; label: string; href: string };

const FOLLOW_UPS = [
  "Feel free to ask another question.",
  "You can ask me more about her projects, skills or background.",
  "Anything else you would like to know?",
  "I can also help with her experience, availability or project details.",
  "Ask another question whenever you're ready.",
];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/** Splits the model reply into prose, an optional action card and a follow-up line. */
function parseReply(raw: string, allowFollowUp: boolean, id: string) {
  let action: ChatAction | null = null;
  let suppress = false;
  const kept: string[] = [];

  for (const line of raw.split("\n")) {
    const t = line.trim();
    if (t.startsWith("::action")) {
      const parts = t.replace(/^::action\s*/, "").split("|").map((p) => p.trim());
      if (parts.length >= 4 && parts[3]) {
        action = {
          title: parts[0],
          description: parts[1],
          label: parts[2],
          href: parts[3],
        };
      }
      continue;
    }
    if (t.startsWith("::nofollowup")) {
      suppress = true;
      continue;
    }
    kept.push(line);
  }

  const text = kept.join("\n").trim();
  const endsWithQuestion = text.endsWith("?");
  const followUp =
    allowFollowUp && !suppress && !endsWithQuestion && text.length > 0
      ? FOLLOW_UPS[hash(id) % FOLLOW_UPS.length]
      : null;

  return { text, action, followUp };
}

function ActionCard({
  action,
  onNavigate,
}: {
  action: ChatAction;
  onNavigate: () => void;
}) {
  const external = /^(https?:|mailto:)/.test(action.href);

  const body = (
    <>
      <div className="text-sm text-ivory">{action.title}</div>
      <p className="mt-1 text-xs text-ivory-dim">{action.description}</p>
    </>
  );

  return (
    <div className="mt-3 rounded-md border border-border bg-panel-2/70 p-3">
      {body}
      {external ? (
        <a
          href={action.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-1.5 text-xs text-ivory transition-colors hover:border-burgundy focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-burgundy"
        >
          {action.label}
          <ExternalLink className="size-3" aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <button
          type="button"
          onClick={() => {
            const id = action.href.split("#")[1];
            const el = id ? document.getElementById(id) : null;
            onNavigate();
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="mt-3 inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-1.5 text-xs text-ivory transition-colors hover:border-burgundy focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-burgundy"
        >
          {action.label} <span aria-hidden>→</span>
        </button>
      )}
    </div>
  );
}

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [slow, setSlow] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (status !== "submitted") {
      setSlow(false);
      return;
    }
    const t = window.setTimeout(() => setSlow(true), 2500);
    return () => window.clearTimeout(t);
  }, [status]);


  useEffect(() => {
    if (open && !busy) textareaRef.current?.focus();
  }, [open, busy, messages.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const ask = (text: string) => {
    const value = text.trim();
    if (!value || busy) return;
    setInput("");
    void sendMessage({ text: value });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close portfolio assistant" : "Ask about Harshitha"}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-border bg-panel-2 px-4 py-3 text-sm text-ivory shadow-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-burgundy"
      >
        {open ? <X className="size-4" /> : <MessageCircle className="size-4" />}
        <span className="hidden sm:inline">{open ? "Close" : "Ask about Harshitha"}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Portfolio assistant"
          className="fixed bottom-20 right-3 z-50 flex h-[min(34rem,75vh)] w-[min(24rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-xl border border-border bg-ink shadow-2xl"
        >
          <header className="border-b border-border/70 px-4 py-3">
            <div className="label-mono">§ Portfolio assistant</div>
            <p className="mt-1 text-xs text-ivory-dim">
              Answers come only from this portfolio. Nothing is stored.
            </p>
          </header>

          <Conversation className="flex-1">
            <ConversationContent className="gap-3 px-3 py-3">
              {messages.length === 0 && (
                <div className="space-y-3">
                  <p className="text-sm text-ivory-dim">
                    Ask anything about Harshitha&apos;s projects, skills, background,
                    availability or work authorisation.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {starterPrompts.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => ask(p)}
                        className="rounded-full border border-border px-3 py-1.5 text-left text-xs text-ivory-dim transition-colors duration-200 hover:border-burgundy hover:text-ivory focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-burgundy"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((message) => {
                const raw = message.parts
                  .map((part) => (part.type === "text" ? part.text : ""))
                  .join("");
                if (!raw) return null;
                const { text, action, followUp } = parseReply(
                  raw,
                  message.role === "assistant" && status !== "streaming",
                  message.id,
                );
                return (
                  <Message from={message.role} key={message.id}>
                    <MessageContent
                      className={
                        message.role === "user"
                          ? "bg-panel-2 text-ivory"
                          : "bg-transparent p-0 text-ivory"
                      }
                    >
                      <MessageResponse className="text-sm leading-relaxed">
                        {text}
                      </MessageResponse>
                      {action && (
                        <ActionCard action={action} onNavigate={() => setOpen(false)} />
                      )}
                      {followUp && (
                        <p className="mt-3 text-xs text-ivory-dim/80">{followUp}</p>
                      )}
                    </MessageContent>
                  </Message>
                );
              })}

              {status === "submitted" && (
                <Shimmer className="px-1 text-sm">
                  {slow ? "Checking the portfolio…" : "Thinking..."}
                </Shimmer>
              )}


              {error && (
                <p className="text-sm text-ivory-dim">
                  I could not retrieve that information accurately. You can email
                  Harshitha directly at{" "}
                  <a className="underline" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                  .

                </p>
              )}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>

          <div className="border-t border-border/70 p-3">
            <PromptInput
              onSubmit={(_message, event) => {
                event.preventDefault();
                ask(input);
              }}
              className="bg-panel-2 border-border"
            >
              <PromptInputTextarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question…"
                className="text-ivory placeholder:text-ivory-dim"
              />

              <PromptInputFooter className="justify-end">
                <PromptInputSubmit status={status} disabled={!input.trim() && !busy} />
              </PromptInputFooter>
            </PromptInput>
          </div>
        </div>
      )}
    </>
  );
}
