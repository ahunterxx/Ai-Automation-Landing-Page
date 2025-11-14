import { LeadForm } from "@/components/LeadForm";
import Link from "next/link";

export default function GetStartedPage() {
  return (
    <div className="app-shell">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 pb-12 pt-8 sm:px-6 lg:px-10">
        <header className="flex flex-wrap items-center justify-between gap-4 pb-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[#8da0d4]">
              AI Business Chatbots
            </p>
            <h1 className="text-3xl font-semibold text-[#0b1333] sm:text-4xl">
              Get Started with <span className="text-gradient">AI Automation</span>
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#5a6a95]">
              Fill out the form and we’ll connect you with an AI specialist to craft
              the perfect chatbot for your business.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#dfe8ff] bg-white px-5 py-2 text-sm font-semibold text-[#1a2760] shadow-sm transition hover:border-[#b6c7ff]"
          >
            ← Back to Home
          </Link>
        </header>

        <main className="glass-panel grid gap-10 px-5 py-8 sm:px-10 lg:px-16">
          <LeadForm />
        </main>
      </div>
    </div>
  );
}

