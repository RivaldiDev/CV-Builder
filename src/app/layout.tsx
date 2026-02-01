import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CV Builder - Create Professional Resumes",
  description: "Build your professional CV/Resume with multiple templates. Export to PDF or DOCX. ATS-friendly, Creative, and Standard styles available.",
  keywords: ["cv builder", "resume builder", "pdf export", "docx export", "ats friendly"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
