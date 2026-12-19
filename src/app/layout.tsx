import type { Metadata } from "next";
import "./globals.css";
import "./industry-themes.css";
export const metadata: Metadata = { title: "Inganathi Driving Academy", description: "Inganathi Driving Academy — learner licence preparation, driving lessons and vehicle hire.", icons: { icon: "/icon.svg" } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en-ZA"><body>{children}</body></html>; }
