import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AI Business Chatbots | Automate Client Conversations",
  description:
    "Experience AI-powered business automation for dental clinics, gyms, real estate, and clothing brands with tailored chatbots.",
  openGraph: {
    title: "AI Business Chatbots",
    description:
      "Select your industry and start chatting with an AI agent built for your business.",
  },
  metadataBase: new URL("https://ai-business-chatbots.example"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} antialiased`}>{children}</body>
    </html>
  );
}
