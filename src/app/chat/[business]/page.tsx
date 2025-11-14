import { ChatExperience } from "@/components/ChatExperience";
import Link from "next/link";
import { notFound } from "next/navigation";

const businessCatalog = {
  "dental-clinic": {
    icon: "🦷",
    name: "Dental Clinic",
    description: "AI assistant for patient support and scheduling.",
  },
  gym: {
    icon: "🏋️",
    name: "Gym",
    description: "Membership help, classes, and personalized fitness tips.",
  },
  "real-estate": {
    icon: "🏠",
    name: "Real Estate",
    description: "Listing discovery, tours, and mortgage guidance.",
  },
  "clothing-brand": {
    icon: "👔",
    name: "Clothing Brand",
    description: "Styling advice and AI-powered product recommendations.",
  },
} as const;

type ChatPageProps = {
  params: {
    business: string;
  };
};

export default function ChatPage({ params }: ChatPageProps) {
  const business = businessCatalog[params.business as keyof typeof businessCatalog];

  if (!business) {
    notFound();
  }

  return (
    <div className="app-shell">
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 pb-16 pt-10 sm:px-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#dfe8ff] bg-white px-4 py-2 text-sm font-semibold text-[#1b2d63] shadow-sm transition hover:border-[#b9c8ff]"
          >
            ← Back to Selection
          </Link>
          <p className="hidden text-sm font-semibold text-[#5472d6] sm:block">
            AI Business Chatbots
          </p>
        </div>

        <section className="mt-8 flex flex-1 flex-col rounded-[32px] border border-[#dfe8ff] bg-white/90 p-6 shadow-xl shadow-blue-50 sm:p-10">
          <div className="border-b border-[#eef2ff] pb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-[#9aa6c7]">
              {business.name} AI Assistant
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f0f5ff] text-3xl">
                {business.icon}
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-[#0d1b36] sm:text-3xl">
                  {business.name} AI Assistant
                </h1>
                <p className="text-sm text-[#6b7ba7]">{business.description}</p>
              </div>
            </div>
          </div>

          <ChatExperience businessName={business.name} emoji={business.icon} />
        </section>
      </div>
    </div>
  );
}

