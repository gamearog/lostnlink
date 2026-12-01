import type { Metadata } from "next";
import { Archivo_Black, Inter, Space_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";
import { LostLinkProvider } from "@/lib/store";
import { ToastViewport } from "@/components/ToastViewport";

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: "400",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "LOSTLINK — NOTHING LOST SHOULD STAY LOST.",
  description:
    "AI-powered object discovery and recovery platform. Report lost or found belongings, analyze visual and semantic compatibility, and verify ownership safely.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${spaceMono.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full bg-white text-black antialiased">
        <MotionConfig reducedMotion="user">
          <LostLinkProvider>
            {children}
            <ToastViewport />
          </LostLinkProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
