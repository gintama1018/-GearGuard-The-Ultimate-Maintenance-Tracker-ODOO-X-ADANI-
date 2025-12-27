import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import MobileNav from "@/components/layout/MobileNav";
import clsx from "clsx";

export const metadata: Metadata = {
  title: "GearGuard - Maintenance Tracker",
  description: "The Ultimate Equipment Maintenance Tracking System",
};

import { ThemeProvider } from "@/components/providers/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="bg-background min-h-screen text-foreground font-sans transition-colors duration-300">
            <div className="flex min-h-screen flex-col md:flex-row">
              <Sidebar />
              <MobileNav />
              <main className={clsx(
                "flex-1 p-4 md:p-8 min-h-[calc(100vh-64px)] md:min-h-screen overflow-x-hidden"
              )}>
                {children}
              </main>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
