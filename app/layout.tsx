import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aman Gupta | Data Engineer",
  description: "Portfolio of Aman Gupta, Data Engineer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* We moved the background and text colors here */}
      <body className="bg-slate-950 text-slate-200 antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}