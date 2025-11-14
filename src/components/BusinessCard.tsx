import Link from "next/link";

type BusinessCardProps = {
  icon: string;
  title: string;
  description: string;
  href: string;
  highlighted?: boolean;
};

export function BusinessCard({
  icon,
  title,
  description,
  href,
  highlighted,
}: BusinessCardProps) {
  return (
    <Link
      href={href}
      className={`card-surface flex h-full flex-col gap-3 p-6 transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#91afff] ${
        highlighted ? "border-[#bcd0ff]" : ""
      }`}
    >
      <span className="text-4xl">{icon}</span>
      <div className="space-y-1">
        <h3 className="text-xl font-semibold text-[#0f1a36]">{title}</h3>
        <p className="text-sm text-[#5a6788]">{description}</p>
      </div>
      <span className="mt-auto text-sm font-semibold text-[#1f5bff]">
        Try assistant →
      </span>
    </Link>
  );
}

