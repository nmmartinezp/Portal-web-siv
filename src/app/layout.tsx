import { Geist, Geist_Mono } from "next/font/google";
import Header from "@shared/layout/Header";
import Footer from "@shared/layout/Footer";
import "@shared/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header /> {children} <Footer />
      </body>
    </html>
  );
}
