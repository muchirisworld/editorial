import React, { useEffect, useRef } from "react";
import {
	createRootRoute,
	HeadContent,
	Link,
	Outlet,
	Scripts,
	useLocation,
} from "@tanstack/react-router";
import { ReactLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { PageTransition } from "@/components/ui/page-transition";

gsap.registerPlugin(ScrollTrigger);

import appCss from "../styles.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "The Company | Design & Engineering Studio" },
			{
				name: "description",
				content:
					"The Company is a design-and-engineering studio helping businesses turn their online presence into a real business pipeline.",
			},
		],
		links: [
			{ rel: "stylesheet", href: appCss },
			{ rel: "preconnect", href: "https://fonts.googleapis.com" },
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous",
			},
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument() {
	const lenisRef = useRef<any>(null);
	const location = useLocation();
	const navRef = useRef<HTMLElement>(null);
	const footerRef = useRef<HTMLDivElement>(null);

	const isContactPage = location.pathname === "/contact";

	useEffect(() => {
		function update(time: number) {
			lenisRef.current?.lenis?.raf(time * 1000);
		}

		gsap.ticker.add(update);

		return () => {
			gsap.ticker.remove(update);
		};
	}, []);

	useEffect(() => {
		// Set up nav background color toggling on scroll
		const trigger = ScrollTrigger.create({
			start: "top -80",
			onUpdate: (self) => {
				if (!navRef.current) return;
				if (self.direction === 1 && self.scroll() > 80) {
					navRef.current.style.backgroundColor = "rgba(241,241,241,0.85)";
					navRef.current.style.backdropFilter = "blur(12px)";
					navRef.current.style.webkitBackdropFilter = "blur(12px)";
				} else if (self.scroll() <= 80) {
					navRef.current.style.backgroundColor = "transparent";
					navRef.current.style.backdropFilter = "none";
					navRef.current.style.webkitBackdropFilter = "none";
				}
			},
		});

		// Scroll to top on path change
		window.scrollTo(0, 0);

		return () => trigger.kill();
	}, [location.pathname]);

	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body className="min-h-screen bg-[#f1f1f1] text-[#181818]">
				<ReactLenis ref={lenisRef} options={{ autoRaf: false }} root>
					{/* Custom Cursor & Curtain Transition */}
					<CustomCursor />
					<PageTransition />

					{/* ═══ Background Column Lines ═══ */}
					<div className="fixed inset-0 pointer-events-none z-0 section-padding">
						<div className="relative h-full w-full flex justify-between">
							<div className="w-px h-full bg-[rgba(0,0,0,0.07)]" />
							<div className="w-px h-full bg-[rgba(0,0,0,0.07)]" />
							<div className="w-px h-full bg-[rgba(0,0,0,0.07)]" />
							<div className="w-px h-full bg-[rgba(0,0,0,0.07)]" />
						</div>
					</div>

					{/* ═══ Global Navigation ═══ */}
					<nav
						ref={navRef}
						className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 h-14 transition-colors duration-300"
						style={{ backgroundColor: "transparent" }}
					>
						<Link
							to="/"
							className="nav-link cursor-pointer"
							activeProps={{ className: "opacity-40" }}
							activeOptions={{ exact: true }}
						>
							(Home)
						</Link>

						<div className="flex items-center gap-2">
							<span className="relative flex h-2 w-2">
								<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
								<span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
							</span>
							<span className="status-badge text-xs tracking-tight select-none">
								Open for projects
							</span>
						</div>

						<div className="flex items-center gap-4 md:gap-6">
							<Link
								to="/capabilities"
								className="nav-link cursor-pointer"
								activeProps={{ className: "opacity-40" }}
							>
								(Capabilities)
							</Link>
							<Link
								to="/work"
								className="nav-link cursor-pointer"
								activeProps={{ className: "opacity-40" }}
							>
								(Works)
							</Link>
							<Link
								to="/about"
								className="nav-link cursor-pointer"
								activeProps={{ className: "opacity-40" }}
							>
								(Manifesto)
							</Link>
							<Link
								to="/contact"
								className="nav-link cursor-pointer font-medium"
								activeProps={{ className: "opacity-40" }}
							>
								(Contact)
							</Link>
						</div>
					</nav>

					{/* Main Page Outlet */}
					<main className="relative z-10 min-h-screen">
						<Outlet />
					</main>

					{/* ═══ Shared Footer (Not shown on Contact page) ═══ */}
					{!isContactPage && (
						<footer
							ref={footerRef}
							className="relative z-10"
							style={{ backgroundColor: "#000" }}
						>
							<div className="px-6 md:px-10 py-20 md:py-32">
								<div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 mb-16 md:mb-24 items-center">
									<div className="flex flex-col items-center">
										<img
											src="https://framerusercontent.com/images/SRdJpd2k6rJLlOIevZ6bommO0.png"
											alt="3D moka pot"
											loading="lazy"
											className="w-40 md:w-56 h-auto"
										/>
										<span
											className="mt-3 text-xs"
											style={{
												fontFamily: "var(--font-body)",
												color: "rgb(120,120,120)",
											}}
										>
											phone.obj
										</span>
									</div>

									<div className="flex flex-col items-start gap-4">
										<p
											className="text-lg md:text-xl text-white max-w-sm"
											style={{
												fontFamily: "var(--font-body)",
												lineHeight: 1.5,
												letterSpacing: "-0.01em",
											}}
										>
											Ready to turn your online presence into a real business pipeline?
										</p>
										<Link
											to="/contact"
											className="text-sm text-white underline hover:opacity-60 transition-opacity"
											style={{ fontFamily: "var(--font-body)" }}
										>
											Start a project with us →
										</Link>
									</div>
								</div>

								{/* "Let's Build" stroke heading */}
								<p
									className="text-center mb-12 md:mb-16 select-none"
									style={{
										fontFamily: "var(--font-serif)",
										fontStyle: "italic",
										fontSize: "clamp(60px, 18vw, 280px)",
										letterSpacing: "-0.05em",
										lineHeight: 0.84,
										WebkitTextStrokeWidth: "1px",
										WebkitTextStrokeColor: "rgba(255,255,255,0.35)",
										color: "transparent",
									}}
								>
									Let's Build
								</p>

								{/* Social links */}
								<div className="flex items-center justify-center gap-8">
									<a
										href="mailto:hello@thecompany.studio"
										className="text-sm text-white transition-opacity hover:opacity-60"
										style={{ fontFamily: "var(--font-body)" }}
									>
										(Email)
									</a>
									<a
										href="https://linkedin.com"
										target="_blank"
										rel="noopener noreferrer"
										className="text-sm text-white transition-opacity hover:opacity-60"
										style={{ fontFamily: "var(--font-body)" }}
									>
										(LinkedIn)
									</a>
									<a
										href="https://x.com"
										target="_blank"
										rel="noopener noreferrer"
										className="text-sm text-white transition-opacity hover:opacity-60"
										style={{ fontFamily: "var(--font-body)" }}
									>
										(x.com)
									</a>
								</div>
							</div>

							{/* Bottom bar */}
							<div
								className="flex items-center justify-center h-9"
								style={{
									borderTop: "1px solid rgba(255,255,255,0.1)",
								}}
							>
								<span
									className="text-xs"
									style={{
										fontFamily: "var(--font-body)",
										color: "rgb(120,120,120)",
									}}
								>
									The Company Studio ✤ © {new Date().getFullYear()}
								</span>
							</div>
						</footer>
					)}

					<Scripts />
				</ReactLenis>
			</body>
		</html>
	);
}
