import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Inganathi Driving Academy", description: "Driving lessons, learner licence support and academy services." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en-ZA"><body>{children}</body></html>; }