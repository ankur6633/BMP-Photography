import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SessionProvider from "@/components/SessionProvider";
import ConditionalLayout from "@/components/ConditionalLayout";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BMP Photography - Professional Photography Services",
  description: "Professional photography services specializing in portraits, events, and commercial photography. Book your session today.",
  keywords: "photography, portraits, events, commercial photography, professional photographer",
  authors: [{ name: "BMP Photography" }],
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: "BMP Photography - Professional Photography Services",
    description: "Professional photography services specializing in portraits, events, and commercial photography.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SessionProvider>
            <ConditionalLayout>
              {children}
            </ConditionalLayout>
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
