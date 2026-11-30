"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { AIChatBox } from "@/components/ai-chat-box";
import { ChatMessage, TypingIndicator } from "@/components/chat-message";
import { useChat } from "@/hooks/use-chat";

const STARTERS = [
  "Help me find engineering colleges",
  "Which colleges are in Karnataka?",
  "What should I study after school?",
];

function Content() {
  const router = useRouter();
  const params = useSearchParams();
  const { messages, isTyping, sendMessage } = useChat();
  const [input, setInput] = useState("");
  const initial = useRef(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = params.get("q");
    if (q && !initial.current) {
      initial.current = true;
      sendMessage(q);
      router.replace("/chat");
    }
  }, [params, sendMessage, router]);

  useEffect(() => {
    if (messages.length) end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isTyping]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="frame counselor-page">
        <Link href="/" className="counselor-back"><ArrowLeft size={15} /> Back to home</Link>
        <div className="counselor-layout">
          <aside className="counselor-intro">
            <p className="eyebrow">01 / The counselor</p>
            <h1>Start with a question.<br /><span>Find your direction.</span></h1>
            <p>Tell us what you want to study. We’ll help you explore the institution records we can source, one question at a time.</p>
            <Link href="/explore" className="counselor-directory-link">Browse the directory <ArrowUpRight size={16} /></Link>
            <div className="counselor-source-note">
              <span>ABOUT THE ANSWERS</span>
              <p>College details are shown with sources. Fees, programs, and admissions information are marked unavailable until verified.</p>
            </div>
          </aside>

          <section className="counselor-thread" aria-label="CollegeAI conversation">
            <header className="counselor-thread-head">
              <span>COLLEGEAI / COUNSELOR</span>
              <span>Source-backed research</span>
            </header>
            <div className="counselor-messages">
              {messages.length === 0 ? (
                <div className="counselor-empty">
                  <span className="counselor-index">01 — OPEN CONVERSATION</span>
                  <h2>Where would you<br />like to begin?</h2>
                  <p>Ask about a college, a field of study, or a place. Try one of these to start:</p>
                  <div className="counselor-starters">
                    {STARTERS.map((prompt, i) => (
                      <button key={prompt} type="button" onClick={() => sendMessage(prompt)}>
                        <span>0{i + 1}</span>{prompt}<ArrowUpRight size={16} />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="counselor-transcript">
                  {messages.map((m) => <ChatMessage key={m.id} message={m} />)}
                  {isTyping && <TypingIndicator />}
                  <div ref={end} />
                </div>
              )}
            </div>
            <div className="counselor-composer">
              <AIChatBox compact value={input} onChange={setInput} onSubmit={sendMessage} placeholder="Ask about a college or what to study…" />
              <p>Check admissions, fees, and programs with the institution before applying.</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default function ChatPage() {
  return <Suspense fallback={<div className="min-h-screen bg-background" />}><Content /></Suspense>;
}
