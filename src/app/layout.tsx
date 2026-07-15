import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Second Brain OS",
  description: "Remember Everything. Build Anything.",
  applicationName: "Second Brain OS",
  authors: [{ name: "G. Vasanth Kumar" }],
  keywords: [
    "Second Brain",
    "Productivity",
    "Knowledge Management",
    "Notes",
    "Tasks",
    "Learning",
    "Projects",
    "AI",
    "Journal"
  ],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Second Brain OS",
    description: "Remember Everything. Build Anything.",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Second Brain OS Logo",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Second Brain OS",
    description: "Remember Everything. Build Anything.",
    images: ["/logo.png"],
  }
};

import { ToastProvider } from "./components/ui/Toast";
import CommandPalette from "./components/ui/CommandPalette";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <ToastProvider>
          {children}
          <CommandPalette />
        </ToastProvider>
      </body>
    </html>
  );
}
