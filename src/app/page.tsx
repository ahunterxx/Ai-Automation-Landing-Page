import { BusinessCard } from "@/components/BusinessCard";
import { CTAButton } from "@/components/CTAButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

const businesses = [
  {
    slug: "dental-clinic",
    icon: "🦷",
    title: "Dental Clinic",
    description: "AI-powered scheduling, reminders, and patient support.",
  },
  {
    slug: "gym",
    icon: "🏋️",
    title: "Gym",
    description: "Personalized fitness guidance and membership assistance.",
  },
  {
    slug: "real-estate",
    icon: "🏠",
    title: "Real Estate",
    description: "Property discovery and on-demand expert advice.",
  },
  {
    slug: "clothing-brand",
    icon: "👔",
    title: "Clothing Brand",
    description: "Fashion curation and style tips for every customer.",
  },
];

export default function Home() {
  return (
    <div className="app-shell">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pb-20 sm:px-6 lg:px-10">
        <Header />

        <main className="glass-panel flex flex-1 flex-col gap-12 px-5 py-10 sm:px-10 lg:px-16">
          <section className="space-y-6 text-center md:text-left">
            <span className="badge mx-auto md:mx-0">Experience AI-Powered</span>
            <h1 className="text-4xl font-semibold leading-tight text-[#081032] sm:text-5xl lg:text-[3.6rem]">
              Experience AI-Powered{" "}
              <span className="text-gradient">Business Automation</span>
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-[#5c688d] md:mx-0">
              Try intelligent chatbots tailored for each industry. Select your
              business type below, then connect with an AI agent that plugs into
              your n8n automations.
            </p>
            <div className="flex flex-col items-center gap-4 md:flex-row md:items-center">
              <CTAButton href="/get-started">Get Started Today</CTAButton>
              <CTAButton href="/get-started" variant="secondary">
                Talk with an expert
              </CTAButton>
            </div>
          </section>

          <section id="chat" className="space-y-6">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-[#8ea0c8] md:text-left">
              Select your business
            </p>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {businesses.map((business, index) => (
                <BusinessCard
                  key={business.slug}
                  icon={business.icon}
                  title={business.title}
                  description={business.description}
                  href={`/chat/${business.slug}`}
                  highlighted={index === 3}
                />
              ))}
            </div>
          </section>

          <section className="space-y-4 rounded-3xl border border-dashed border-[#b7c9ff] bg-[#f5f8ff] px-6 py-8 text-center">
            <p className="text-lg font-semibold text-[#0d1b36]">
              Ready to automate your business with AI?
            </p>
            <CTAButton href="/get-started" icon={<span>⚡️</span>}>
              Get Started Today
            </CTAButton>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
