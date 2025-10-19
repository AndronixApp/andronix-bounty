import type { Metadata } from "next";
import { Geist, Geist_Mono, Oxanium } from "next/font/google";
import "../index.css";
import Providers from "@/components/providers";
import Header from "@/components/header";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const oxanium = Oxanium({
	variable: "--font-oxanium",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "bounty",
	description: "bounty",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={`${geistSans.variable} ${geistMono.variable} ${oxanium.variable} antialiased`}
			>
				<Providers>
					<div className="grid grid-rows-[auto_1fr] bg-background">
						<Header />
						<div className="p-5">
						{children}
						</div>
					</div>
				</Providers>
			</body>
		</html>
	);
}
