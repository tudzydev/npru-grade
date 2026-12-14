import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["thai", "latin"],
  variable: "--font-prompt",
});

export const metadata: Metadata = {
  title: "NPRU Student - ระบบตรวจสอบคะแนนและเกรด",
  description: "ระบบบริการการศึกษา มหาวิทยาลัยราชภัฏนครปฐม",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${prompt.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-100 font-sans text-slate-900">
        {children}
      </body>
    </html>
  );
}
