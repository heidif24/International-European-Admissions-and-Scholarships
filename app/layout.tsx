import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Northstar | European Study Advisory", description: "Clear, practical guidance for applicants in Nigeria exploring higher education in the Netherlands and across Europe." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
