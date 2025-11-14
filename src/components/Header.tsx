import Link from "next/link";

export function Header() {
  return (
    <header className="flex w-full items-center justify-between gap-4 pb-8 pt-10 md:pt-12">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eff4ff] text-2xl">
          ✨
        </div>
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-[#5b6c92]">
            AI Automation
          </p>
          <p className="text-lg font-semibold text-[#0e1b3d]">
            AI Business Chatbots
          </p>
        </div>
      </div>
      <Link
        href="#contact"
        className="hidden rounded-full border border-[#dbe3fb] px-5 py-2 text-sm font-semibold text-[#1b3ebb] transition hover:border-[#b6c6ff] hover:text-[#1b3ebb] md:inline-flex"
      >
        Talk to us
      </Link>
    </header>
  );
}

