"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import type { ChatExperienceListQueryResult, ChatProjectListQueryResult } from "@/sanity.types";
import MarkdownMessage from "./MarkdownMessage";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatWidgetProps {
  projects?: ChatProjectListQueryResult;
  experience?: ChatExperienceListQueryResult;
}

type PickerView = "root" | "projects" | "experience";

// Matches the fallback contact link used elsewhere on the site (Header,
// About section) when no CMS-configured link is available.
const CONTACT_HREF = "mailto:genreycristobal03@gmail.com";

const FIT_ACTION = {
  label: "Am I a fit for a Software Engineer role?",
  prompt: "Based on Genrey's experience and projects, is he a good fit for a Software Engineer role? Make the case with specifics.",
};

const MAX_HISTORY_SENT = 12;
const MAX_MESSAGE_LENGTH = 1000;

function ChatBubbleIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8-1.17 0-2.29-.2-3.31-.566L3 21l1.66-4.98A7.955 7.955 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      />
    </svg>
  );
}

function CloseIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function SendIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
}

function BackIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function DocumentIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 3.5h6.5L18 8v11.5a1 1 0 01-1 1H7a1 1 0 01-1-1V4.5a1 1 0 011-1z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 3.5V8H18M9 13h6M9 16.5h6" />
    </svg>
  );
}

function CheckBadgeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <circle cx="12" cy="12" r="9" strokeWidth={2} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.5 12.5l2.5 2.5 4.5-5" />
    </svg>
  );
}

function BriefcaseIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <rect x="3" y="7.5" width="18" height="12" rx="2" strokeWidth={2} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7.5V6a2 2 0 012-2h4a2 2 0 012 2v1.5M3 12.5h18" />
    </svg>
  );
}

function FolderIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3.5 7a1.5 1.5 0 011.5-1.5h4l2 2h8a1.5 1.5 0 011.5 1.5v8.5a1.5 1.5 0 01-1.5 1.5H5a1.5 1.5 0 01-1.5-1.5V7z"
      />
    </svg>
  );
}

function ChevronRightIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}

function MailIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 6.5A1.5 1.5 0 014.5 5h15A1.5 1.5 0 0121 6.5v11a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 17.5v-11z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6.5l8 6 8-6" />
    </svg>
  );
}

export default function ChatWidget({ projects = [], experience = [] }: ChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pickerView, setPickerView] = useState<PickerView>("root");
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, open]);

  // Auto-grow the textarea with its content, up to a cap (CSS max-h-28 takes
  // over from there and the box scrolls internally).
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [input]);

  // Quick actions fill the box instead of sending immediately, so the
  // visitor can add their own context before it goes out.
  const fillInput = (text: string) => {
    setInput(text);
    const el = textareaRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(text.length, text.length);
    });
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!trimmed || loading) return;

    setError(null);
    const historyToSend = messages.slice(-MAX_HISTORY_SENT);
    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history: historyToSend }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data?.error || "Something went wrong. Please try again.");
        return;
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.reply as string }]);
    } catch {
      setError("Network error — please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage(input);
    }
  };

  const handleBack = () => {
    if (loading) return;
    setMessages([]);
    setError(null);
    setInput("");
    setPickerView("root");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close chat" : "Chat about Genrey"}
        aria-expanded={open}
        className="fixed bottom-20 right-5 z-[96] flex h-14 w-14 items-center justify-center rounded-full bg-cyan-400 text-gray-950 shadow-lg shadow-cyan-500/30 transition-transform hover:scale-105 active:scale-95 sm:bottom-24 sm:right-6"
      >
        {open ? <CloseIcon /> : <ChatBubbleIcon />}
      </button>

      {open && (
        <div className="fixed inset-x-4 bottom-[9.25rem] z-[95] flex h-[70vh] max-h-[600px] flex-col overflow-hidden rounded-2xl border border-cyan-400/20 bg-gray-900 shadow-2xl sm:inset-x-auto sm:bottom-[10.5rem] sm:right-6 sm:h-[600px] sm:w-96">
          <div className="flex items-center justify-between border-b border-gray-800 bg-gray-900/95 px-4 py-3">
            <div className="flex items-center gap-2">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={loading}
                  aria-label="Back to start"
                  className="-ml-1 rounded-md p-1 text-gray-400 transition-colors hover:text-white disabled:opacity-40"
                >
                  <BackIcon className="h-5 w-5" />
                </button>
              )}
              <div>
                <p className="text-sm font-semibold text-white">Ask about Genrey</p>
                <p className="text-xs text-gray-400">AI assistant · answers using his real background</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-md p-1 text-gray-400 transition-colors hover:text-white"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.length === 0 && (
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-gray-300">
                  Hi! I can answer questions about Genrey&apos;s experience, projects, and whether he might be a
                  fit for a role you&apos;re hiring for.
                </p>

                {pickerView === "root" && (
                  <div className="flex flex-col gap-2">
                    <a
                      href="/resume.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-left text-sm font-medium text-cyan-300 transition-colors hover:bg-cyan-400/20"
                    >
                      <DocumentIcon className="h-4 w-4 shrink-0" />
                      View / download resume
                    </a>
                    <button
                      type="button"
                      onClick={() => fillInput(FIT_ACTION.prompt)}
                      className="flex items-center gap-2.5 rounded-lg border border-gray-700 bg-gray-800/60 px-3 py-2 text-left text-sm text-gray-200 transition-colors hover:border-cyan-400/40 hover:bg-gray-800"
                    >
                      <CheckBadgeIcon className="h-4 w-4 shrink-0 text-cyan-300" />
                      {FIT_ACTION.label}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickerView("experience")}
                      className="flex items-center justify-between gap-2.5 rounded-lg border border-gray-700 bg-gray-800/60 px-3 py-2 text-left text-sm text-gray-200 transition-colors hover:border-cyan-400/40 hover:bg-gray-800"
                    >
                      <span className="flex items-center gap-2.5">
                        <BriefcaseIcon className="h-4 w-4 shrink-0 text-cyan-300" />
                        Ask about his experience
                      </span>
                      <ChevronRightIcon className="h-4 w-4 shrink-0 text-gray-500" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPickerView("projects")}
                      className="flex items-center justify-between gap-2.5 rounded-lg border border-gray-700 bg-gray-800/60 px-3 py-2 text-left text-sm text-gray-200 transition-colors hover:border-cyan-400/40 hover:bg-gray-800"
                    >
                      <span className="flex items-center gap-2.5">
                        <FolderIcon className="h-4 w-4 shrink-0 text-cyan-300" />
                        Ask about a project
                      </span>
                      <ChevronRightIcon className="h-4 w-4 shrink-0 text-gray-500" />
                    </button>
                  </div>
                )}

                {pickerView === "experience" && (
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setPickerView("root")}
                      className="inline-flex w-fit items-center gap-1 text-xs font-medium text-gray-400 transition-colors hover:text-cyan-300"
                    >
                      <BackIcon className="h-3.5 w-3.5" />
                      Back
                    </button>
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                      Pick a role to ask about
                    </p>
                    {experience.length === 0 ? (
                      <p className="text-sm text-gray-400">No experience entries available yet — just ask directly.</p>
                    ) : (
                      experience.map((exp, index) => (
                        <button
                          key={`${exp.company}-${exp.role}-${index}`}
                          type="button"
                          onClick={() =>
                            fillInput(`Tell me about Genrey's time at ${exp.company} as ${exp.role}.`)
                          }
                          className="flex items-start gap-2.5 rounded-lg border border-gray-700 bg-gray-800/60 px-3 py-2 text-left text-sm text-gray-200 transition-colors hover:border-cyan-400/40 hover:bg-gray-800"
                        >
                          <BriefcaseIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                          <span className="flex flex-col">
                            <span>{exp.role}</span>
                            <span className="text-xs text-gray-500">
                              {exp.company} · {exp.duration}
                            </span>
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                )}

                {pickerView === "projects" && (
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setPickerView("root")}
                      className="inline-flex w-fit items-center gap-1 text-xs font-medium text-gray-400 transition-colors hover:text-cyan-300"
                    >
                      <BackIcon className="h-3.5 w-3.5" />
                      Back
                    </button>
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                      Pick a project to ask about
                    </p>
                    {projects.length === 0 ? (
                      <p className="text-sm text-gray-400">No projects available yet — just ask directly.</p>
                    ) : (
                      projects.map((project) => (
                        <button
                          key={project.slug}
                          type="button"
                          onClick={() => fillInput(`Tell me about the "${project.title}" project.`)}
                          className="flex items-center gap-2.5 rounded-lg border border-gray-700 bg-gray-800/60 px-3 py-2 text-left text-sm text-gray-200 transition-colors hover:border-cyan-400/40 hover:bg-gray-800"
                        >
                          <FolderIcon className="h-4 w-4 shrink-0 text-cyan-300" />
                          {project.title}
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
            )}

            {messages.map((msg, index) => (
              <div key={index}>
                <div className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  {msg.role === "user" ? (
                    <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl bg-cyan-400 px-3.5 py-2 text-sm leading-relaxed text-gray-950">
                      {msg.content}
                    </div>
                  ) : (
                    <div className="max-w-[85%] rounded-2xl bg-gray-800 px-3.5 py-2 text-gray-100">
                      <MarkdownMessage content={msg.content} />
                    </div>
                  )}
                </div>

                {msg.role === "assistant" && (
                  <div className="mt-1.5 flex justify-start">
                    <a
                      href={CONTACT_HREF}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gray-700 px-2.5 py-1 text-xs text-gray-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                    >
                      <MailIcon />
                      Prefer to talk directly? Contact Genrey
                    </a>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 rounded-2xl bg-gray-800 px-4 py-3">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-400" />
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="border-t border-red-500/20 bg-red-500/10 px-4 py-2 text-xs text-red-300">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-gray-800 p-3">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about Genrey's experience..."
              maxLength={MAX_MESSAGE_LENGTH}
              disabled={loading}
              rows={1}
              className="max-h-28 flex-1 resize-none overflow-y-auto rounded-2xl border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-white placeholder:text-gray-500 focus:border-cyan-400 focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-400 text-gray-950 transition-transform hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
            >
              <SendIcon />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
