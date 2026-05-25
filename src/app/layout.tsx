import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { Toaster } from "sonner";
import { Header } from "@/components/header";
import { ScrollProgress } from "@/components/scroll-progress";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Baqer Qasim - Personal Portfolio",
  description:
    "Personal portfolio of Baqer Qasim — frontend developer focused on modern, performant web interfaces.",
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} antialiased`}>
        <ThemeProvider>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <footer className="border-t border-border bg-secondary/50 py-12 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Baqer Qasim. All Rights Reserved.</p>
          </footer>
          <Toaster richColors position="top-center" closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
