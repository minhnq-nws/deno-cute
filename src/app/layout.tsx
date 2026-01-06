import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
    weight: "400",
    subsets: ["latin"],
    variable: '--font-pixel',
});

const vt323 = VT323({
    weight: "400",
    subsets: ["latin"],
    variable: '--font-terminal',
});

export const metadata: Metadata = {
    title: "Deno is Cute! 🦕",
    description: "A fun pixel art website celebrating the cuteness of Deno runtime",
    keywords: ["deno", "pixel art", "cute", "retro", "gaming"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${pressStart.variable} ${vt323.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
