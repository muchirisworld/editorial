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
		const isHomePage = location.pathname === "/";

		// Initialize styles depending on whether we are on the homepage
		if (isHomePage) {
			if (navRef.current) {
				navRef.current.style.opacity = "0";
				navRef.current.style.pointerEvents = "none";
				navRef.current.style.transform = "translateY(-10px)";
				navRef.current.style.transition = "opacity 0.4s ease, transform 0.4s ease, background-color 0.3s ease";
			}
		} else {
			if (navRef.current) {
				navRef.current.style.opacity = "1";
				navRef.current.style.pointerEvents = "auto";
				navRef.current.style.transform = "translateY(0)";
				navRef.current.style.transition = "background-color 0.3s ease";
			}
		}

		// Set up nav background color & visibility toggling on scroll
		const trigger = ScrollTrigger.create({
			start: "top -80",
			onUpdate: (self) => {
				if (!navRef.current) return;
				const scrollY = self.scroll();

				if (isHomePage) {
					// On homepage, only show navigation after scrolling past hero section (approx 80vh)
					const threshold = window.innerHeight * 0.8;
					if (scrollY > threshold) {
						navRef.current.style.opacity = "1";
						navRef.current.style.pointerEvents = "auto";
						navRef.current.style.transform = "translateY(0)";
						navRef.current.style.backgroundColor = "rgba(241,241,241,0.85)";
						navRef.current.style.backdropFilter = "blur(12px)";
						navRef.current.style.webkitBackdropFilter = "blur(12px)";
					} else {
						navRef.current.style.opacity = "0";
						navRef.current.style.pointerEvents = "none";
						navRef.current.style.transform = "translateY(-10px)";
						navRef.current.style.backgroundColor = "transparent";
						navRef.current.style.backdropFilter = "none";
						navRef.current.style.webkitBackdropFilter = "none";
					}
				} else {
					// Non-homepage scroll behavior
					if (scrollY > 80) {
						navRef.current.style.backgroundColor = "rgba(241,241,241,0.85)";
						navRef.current.style.backdropFilter = "blur(12px)";
						navRef.current.style.webkitBackdropFilter = "blur(12px)";
					} else {
						navRef.current.style.backgroundColor = "transparent";
						navRef.current.style.backdropFilter = "none";
						navRef.current.style.webkitBackdropFilter = "none";
					}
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
			<body className="min-h-screen bg-background text-foreground">
				<ReactLenis ref={lenisRef} options={{ autoRaf: false }} root>
					{/* Custom Cursor & Curtain Transition */}
					<CustomCursor />
					<PageTransition />

					{/* ═══ Background Column Lines ═══ */}
					<div className="fixed inset-0 pointer-events-none z-0 section-padding">
						<div className="relative h-full w-full flex justify-between">
							<div className="w-px h-full bg-border-inline" />
							<div className="w-px h-full bg-border-inline" />
							<div className="w-px h-full bg-border-inline" />
							<div className="w-px h-full bg-border-inline" />
							<div className="w-px h-full bg-border-inline" />
						</div>
					</div>

					{/* ═══ Global Navigation ═══ */}
					<nav
						ref={navRef}
						className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 h-14 transition-colors duration-300 bg-transparent"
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
							className="relative z-10 bg-black"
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
										<span className="mt-3 text-xs font-body text-neutral-500">
											phone.obj
										</span>
									</div>

									<div className="flex flex-col items-start gap-4">
										<p className="text-lg md:text-xl text-white max-w-sm font-body leading-relaxed tracking-tight">
											Ready to turn your online presence into a real business pipeline?
										</p>
										<Link
											to="/contact"
											className="text-sm text-white underline hover:opacity-60 transition-opacity font-body"
										>
											Start a project with us →
										</Link>
									</div>
								</div>

								{/* "Let's Build" stroke heading */}
								<p className="text-center mb-12 md:mb-16 select-none stroke-heading stroke-heading-md text-stroke-white-subtle">
									Let's Build
								</p>

								{/* Social links */}
								<div className="flex items-center justify-center gap-8">
									<a
										href="mailto:hello@thecompany.studio"
										className="text-sm text-white transition-opacity hover:opacity-60 font-body"
									>
										(Email)
									</a>
									<a
										href="https://linkedin.com"
										target="_blank"
										rel="noopener noreferrer"
										className="text-sm text-white transition-opacity hover:opacity-60 font-body"
									>
										(LinkedIn)
									</a>
									<a
										href="https://x.com"
										target="_blank"
										rel="noopener noreferrer"
										className="text-sm text-white transition-opacity hover:opacity-60 font-body"
									>
										(x.com)
									</a>
								</div>
							</div>

							{/* Bottom bar */}
							<div className="flex items-center justify-center h-9 border-t border-white/10">
								<span className="text-xs font-body text-neutral-500">
									© {new Date().getFullYear()} The Company.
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
