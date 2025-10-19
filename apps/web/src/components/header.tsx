"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ModeToggle } from "./mode-toggle";
import { UserMenu } from "./auth/user-menu";
import Logo from "./logo";
import { Button } from "./ui/button";
import { HelpCircle } from "lucide-react";

export default function Header() {
	const pathname = usePathname();

	const navItems = [
		{ href: "/", label: "Bounties" },
		{ href: "/submissions", label: "Submissions" },
	];

	return (
		<div className="">
			<div className="flex flex-row items-center justify-between px-4 py-1 h-16">
				<div className="flex items-center gap-8">
					<Logo />
					<nav className="hidden md:flex items-center gap-1">
						{navItems.map((item) => (
							<Button
								key={item.href}
								variant={pathname === item.href ? "default" : "ghost"}
								asChild
							>
								<Link href={item.href as "/" | `/submissions`}>{item.label}</Link>
							</Button>
						))}
					</nav>
				</div>
				<div className="flex items-center gap-2">
					<Button
						variant="outline"
						asChild
						title="Help"
					>
						
						<a
							href="https://docs.andronix.app/blog/andronix-maintainers"
							target="_blank"
							rel="noopener noreferrer"
						>
							Help<HelpCircle className="h-5 w-5" />
						</a>
					</Button>
					<ModeToggle />
					<UserMenu />
				</div>
			</div>
			<hr />
		</div>
	);
}
