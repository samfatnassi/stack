import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BlueStack – We Build AI-Powered Digital Products",
  description:
    "BlueStack is a premium full-stack development agency specialising in AI integration, cloud architecture, custom web apps and digital strategy.",
  keywords: "AI agency, web development, Claude AI, Next.js, cloud, SaaS, digital products",
  openGraph: {
    title: "BlueStack – We Build AI-Powered Digital Products",
    description: "Premium development agency: AI, cloud & custom software.",
    url: "https://bluestack.dev",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
