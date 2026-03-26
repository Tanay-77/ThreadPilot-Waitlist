import type {Metadata} from 'next';
import { Inter, Geist } from 'next/font/google';
import './globals.css';
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: 'ThreadPilot | Stop scrolling AI chats in seconds',
  description: 'ThreadPilot adds a smart sidebar to ChatGPT, Claude, and Gemini so you can jump to any question instantly.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={cn("dark", "font-sans", geist.variable)}>
      <body className="font-sans antialiased bg-[#050505] text-white" suppressHydrationWarning>{children}</body>
    </html>
  );
}
