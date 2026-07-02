/**
 * StaggeredMenu Component
 *
 * A high-end navigation menu with staggered entrance animations,
 * multiple background layers, and custom-animated layout elements.
 * Features:
 * - GSAP-powered multi-layer sliding transitions
 * - Framer Motion-powered gliding hover capsule (auto-fitting list item bounds)
 * - Kinetic double-text slide-up hover effect
 * - Live timezone-aware studio clock
 * - Real-time availability indicator
 * - Full alignment with site header and SPA active route states
 */

import { Link } from "@tanstack/react-router";
import { type ClassValue, clsx } from "clsx";
import { gsap } from "gsap";
import { Globe } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type React from "react";
import {
	useCallback,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// Safe layout effect for SSR compatibility
const useSafeLayoutEffect =
	typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface StaggeredMenuItem {
	label: string;
	ariaLabel: string;
	link: string;
	badge?: string;
}

export interface StaggeredMenuSocialItem {
	label: string;
	link: string;
}

export interface StaggeredMenuProps {
	/** Position of the menu panel */
	position?: "left" | "right";
	/** Background colors for the staggered layers */
	colors?: string[];
	/** Primary navigation items */
	items?: StaggeredMenuItem[];
	/** Social media links */
	socialItems?: StaggeredMenuSocialItem[];
	/** Whether to show social links section */
	displaySocials?: boolean;
	/** Whether to show '01', '02' numbering next to items */
	displayItemNumbering?: boolean;
	/** Custom class for the wrapper */
	className?: string;
	/** Custom logo or icon to display in the header */
	logo?: React.ReactNode;
	/** Color of the menu button when closed */
	menuButtonColor?: string;
	/** Color of the menu button when open */
	openMenuButtonColor?: string;
	/** Brand accent color for highlights */
	accentColor?: string;
	/** Whether the menu wrapper should be fixed to viewport */
	isFixed?: boolean;
	/** Whether to animate the menu button color transition */
	changeMenuColorOnOpen?: boolean;
	/** Close menu when clicking outside the panel */
	closeOnClickAway?: boolean;
	/** Callback when menu starts opening */
	onMenuOpen?: () => void;
	/** Callback when menu starts closing */
	onMenuClose?: () => void;
}

export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
	position = "right",
	colors = ["#111111", "#FF6B50", "#050505"],
	items = [],
	socialItems = [],
	displaySocials = true,
	displayItemNumbering = true,
	className,
	logo,
	menuButtonColor = "#ebebeb",
	openMenuButtonColor = "#ebebeb",
	changeMenuColorOnOpen = true,
	accentColor = "#FF6B50",
	isFixed = true,
	closeOnClickAway = true,
	onMenuOpen,
	onMenuClose,
}) => {
	const [open, setOpen] = useState(false);
	const openRef = useRef(false);
	const panelRef = useRef<HTMLDivElement | null>(null);
	const preLayersRef = useRef<HTMLDivElement | null>(null);
	const preLayerElsRef = useRef<HTMLElement[]>([]);
	const plusHRef = useRef<HTMLSpanElement | null>(null);
	const plusVRef = useRef<HTMLSpanElement | null>(null);
	const iconRef = useRef<HTMLDivElement | null>(null);
	const textInnerRef = useRef<HTMLDivElement | null>(null);
	const [textLines, setTextLines] = useState<string[]>(["Menu", "Close"]);

	const openTlRef = useRef<gsap.core.Timeline | null>(null);
	const closeTweenRef = useRef<gsap.core.Tween | null>(null);
	const spinTweenRef = useRef<gsap.core.Timeline | null>(null);
	const textCycleAnimRef = useRef<gsap.core.Tween | null>(null);
	const colorTweenRef = useRef<gsap.core.Tween | null>(null);
	const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
	const busyRef = useRef(false);

	// Advanced menu UI states
	const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
	const [currentTime, setCurrentTime] = useState<string>("");

	// Clock updating loop
	useEffect(() => {
		const updateTime = () => {
			const options: Intl.DateTimeFormatOptions = {
				timeZone: "Africa/Nairobi",
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit",
				hour12: true,
			};
			setCurrentTime(
				new Intl.DateTimeFormat("en-US", options).format(new Date()),
			);
		};
		updateTime();
		const interval = setInterval(updateTime, 1000);
		return () => clearInterval(interval);
	}, []);

	// Synchronize CSS transforms on mount/update (client-only)
	useSafeLayoutEffect(() => {
		const ctx = gsap.context(() => {
			const panel = panelRef.current;
			const preContainer = preLayersRef.current;
			const plusH = plusHRef.current;
			const plusV = plusVRef.current;
			const icon = iconRef.current;
			const textInner = textInnerRef.current;

			if (!panel || !plusH || !plusV || !icon || !textInner) return;

			let preLayers: HTMLElement[] = [];
			if (preContainer) {
				preLayers = Array.from(
					preContainer.querySelectorAll(".sm-prelayer"),
				) as HTMLElement[];
			}
			preLayerElsRef.current = preLayers;

			gsap.set([panel, ...preLayers], { yPercent: -100, xPercent: 0 });
			gsap.set(plusH, { transformOrigin: "50% 50%", rotate: 0 });
			gsap.set(plusV, { transformOrigin: "50% 50%", rotate: 90 });
			gsap.set(icon, { rotate: 0, transformOrigin: "50% 50%" });
			gsap.set(textInner, { yPercent: 0 });

			if (toggleBtnRef.current)
				gsap.set(toggleBtnRef.current, { color: menuButtonColor });
		});
		return () => ctx.revert();
	}, [menuButtonColor]);

	// Lock body scroll when menu is open
	useEffect(() => {
		if (open) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "";
		}
		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);

	const buildOpenTimeline = useCallback(() => {
		const panel = panelRef.current;
		const layers = preLayerElsRef.current;
		if (!panel) return null;

		openTlRef.current?.kill();
		if (closeTweenRef.current) {
			closeTweenRef.current.kill();
			closeTweenRef.current = null;
		}

		const itemEls = Array.from(
			panel.querySelectorAll(".sm-panel-itemLabel"),
		) as HTMLElement[];
		const socialTitle = panel.querySelector(
			".sm-socials-title",
		) as HTMLElement | null;
		const socialLinks = Array.from(
			panel.querySelectorAll(".sm-socials-link"),
		) as HTMLElement[];
		const infoSection = panel.querySelector(
			".sm-info-section",
		) as HTMLElement | null;

		const layerStates = layers.map((el) => ({
			el,
			start: Number(gsap.getProperty(el, "yPercent")),
		}));
		const panelStart = Number(gsap.getProperty(panel, "yPercent"));

		if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 5 });
		if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
		if (socialLinks.length) gsap.set(socialLinks, { y: 20, opacity: 0 });
		if (infoSection) gsap.set(infoSection, { opacity: 0, y: 15 });

		const tl = gsap.timeline({ paused: true });

		layerStates.forEach((ls, i) => {
			tl.fromTo(
				ls.el,
				{ yPercent: ls.start },
				{ yPercent: 0, duration: 0.55, ease: "power4.out" },
				i * 0.08,
			);
		});

		const lastTime = layerStates.length ? (layerStates.length - 1) * 0.08 : 0;
		const panelInsertTime = lastTime + (layerStates.length ? 0.09 : 0);
		const panelDuration = 0.7;

		tl.fromTo(
			panel,
			{ yPercent: panelStart },
			{ yPercent: 0, duration: panelDuration, ease: "power4.out" },
			panelInsertTime,
		);

		if (itemEls.length) {
			const itemsStart = panelInsertTime + panelDuration * 0.15;
			tl.to(
				itemEls,
				{
					yPercent: 0,
					rotate: 0,
					duration: 0.9,
					ease: "power3.out",
					stagger: { each: 0.08, from: "start" },
				},
				itemsStart,
			);
		}

		if (socialTitle || socialLinks.length) {
			const socialsStart = panelInsertTime + panelDuration * 0.35;
			if (socialTitle)
				tl.to(
					socialTitle,
					{ opacity: 1, duration: 0.5, ease: "power2.out" },
					socialsStart,
				);
			if (socialLinks.length) {
				tl.to(
					socialLinks,
					{
						y: 0,
						opacity: 1,
						duration: 0.5,
						ease: "power2.out",
						stagger: { each: 0.06, from: "start" },
					},
					socialsStart + 0.03,
				);
			}
		}

		if (infoSection) {
			tl.to(
				infoSection,
				{ opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
				panelInsertTime + panelDuration * 0.5,
			);
		}

		openTlRef.current = tl;
		return tl;
	}, []);

	const playOpen = useCallback(() => {
		if (busyRef.current) return;
		busyRef.current = true;
		const tl = buildOpenTimeline();
		if (tl) {
			tl.eventCallback("onComplete", () => {
				busyRef.current = false;
			});
			tl.play(0);
		} else {
			busyRef.current = false;
		}
	}, [buildOpenTimeline]);

	const playClose = useCallback(() => {
		openTlRef.current?.kill();
		openTlRef.current = null;
		const panel = panelRef.current;
		const layers = preLayerElsRef.current;
		if (!panel) return;

		const all: HTMLElement[] = [...layers, panel];
		closeTweenRef.current?.kill();

		closeTweenRef.current = gsap.to(all, {
			yPercent: -100,
			duration: 0.4,
			ease: "power3.in",
			stagger: {
				each: 0.06,
				from: "end",
			},
			overwrite: "auto",
			onComplete: () => {
				busyRef.current = false;
			},
		});
	}, []);

	const animateIcon = useCallback((opening: boolean) => {
		const icon = iconRef.current;
		const h = plusHRef.current;
		const v = plusVRef.current;
		if (!icon || !h || !v) return;

		spinTweenRef.current?.kill();
		if (opening) {
			spinTweenRef.current = gsap
				.timeline({ defaults: { ease: "power4.out" } })
				.to(h, { rotate: 45, duration: 0.5 }, 0)
				.to(v, { rotate: -45, duration: 0.5 }, 0);
		} else {
			spinTweenRef.current = gsap
				.timeline({ defaults: { ease: "power3.inOut" } })
				.to(h, { rotate: 0, duration: 0.35 }, 0)
				.to(v, { rotate: 90, duration: 0.35 }, 0);
		}
	}, []);

	const animateColor = useCallback(
		(opening: boolean) => {
			const btn = toggleBtnRef.current;
			if (!btn) return;
			colorTweenRef.current?.kill();

			if (changeMenuColorOnOpen) {
				const targetColor = opening ? openMenuButtonColor : menuButtonColor;
				colorTweenRef.current = gsap.to(btn, {
					color: targetColor,
					delay: 0.18,
					duration: 0.3,
					ease: "power2.out",
				});
			}
		},
		[openMenuButtonColor, menuButtonColor, changeMenuColorOnOpen],
	);

	const animateText = useCallback((opening: boolean) => {
		const inner = textInnerRef.current;
		if (!inner) return;
		textCycleAnimRef.current?.kill();

		const seq = opening ? ["Menu", "...", "Close"] : ["Close", "...", "Menu"];

		setTextLines(seq);
		gsap.set(inner, { yPercent: 0 });

		const lineCount = seq.length;
		const finalShift = ((lineCount - 1) / lineCount) * 100;

		textCycleAnimRef.current = gsap.to(inner, {
			yPercent: -finalShift,
			duration: 0.5,
			ease: "power4.out",
		});
	}, []);

	const toggleMenu = useCallback(() => {
		const target = !openRef.current;
		openRef.current = target;
		setOpen(target);

		if (target) {
			onMenuOpen?.();
			playOpen();
		} else {
			onMenuClose?.();
			playClose();
		}

		animateIcon(target);
		animateColor(target);
		animateText(target);
	}, [
		playOpen,
		playClose,
		animateIcon,
		animateColor,
		animateText,
		onMenuOpen,
		onMenuClose,
	]);

	// Handle escape key to close menu
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape" && open) {
				toggleMenu();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [open, toggleMenu]);

	// Click outside to close
	useEffect(() => {
		if (!closeOnClickAway || !open) return;
		const handleClickOutside = (event: MouseEvent) => {
			if (
				panelRef.current &&
				!panelRef.current.contains(event.target as Node) &&
				toggleBtnRef.current &&
				!toggleBtnRef.current.contains(event.target as Node)
			) {
				toggleMenu();
			}
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, [closeOnClickAway, open, toggleMenu]);

	return (
		<div
			className={cn(
				"sm-scope overflow-hidden select-none font-sans pointer-events-none",
				isFixed
					? "fixed inset-0 z-[100]"
					: "relative w-full h-full min-h-[600px]",
				className,
			)}
		>
			<div
				className="staggered-menu-wrapper w-full h-full pointer-events-none"
				style={{ "--sm-accent": accentColor } as React.CSSProperties}
				data-position={position}
			>
				{/* Layer Backgrounds */}
				<div
					ref={preLayersRef}
					className={cn(
						"sm-prelayers absolute inset-0 pointer-events-none z-[5] w-full h-full",
					)}
				>
					{colors.slice(0, -1).map((c) => (
						<div
							key={c}
							className="sm-prelayer absolute inset-0 w-full h-full"
							style={{ background: c, transform: "translateY(-100%)" }}
						/>
					))}
				</div>

				{/* Header with Logo & Toggle aligned with root layout nav padding & height */}
				<header className="fixed top-0 left-0 right-0 flex items-center justify-between px-6 py-6 md:px-12 z-[20] pointer-events-none bg-gradient-to-b from-[#050505] via-[#050505]/80 to-transparent">
					<div className="pointer-events-auto">
						{logo || (
							<div className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center">
								<Globe className="w-6 h-6 text-foreground" />
							</div>
						)}
					</div>

					<button
						type="button"
						ref={toggleBtnRef}
						onClick={toggleMenu}
						className="sm-toggle pointer-events-auto flex items-center gap-3 px-6 py-3 rounded-full bg-[#111111]/80 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all focus:outline-none backdrop-blur-md cursor-pointer shadow-lg hover:scale-105 active:scale-95 duration-200"
						aria-expanded={open}
					>
						<div className="relative h-[1.2em] overflow-hidden min-w-[50px] text-left">
							<div
								ref={textInnerRef}
								className="flex flex-col font-mono font-bold uppercase tracking-wider text-xs"
							>
								{textLines.map((line) => (
									<span
										key={line}
										className="h-[1.2em] leading-tight flex items-center"
									>
										{line}
									</span>
								))}
							</div>
						</div>
						<div ref={iconRef} className="relative w-3.5 h-3.5">
							<span
								ref={plusHRef}
								className="absolute top-1/2 left-0 w-full h-0.5 bg-current rounded-full -translate-y-1/2"
							/>
							<span
								ref={plusVRef}
								className="absolute top-0 left-1/2 w-0.5 h-full bg-current rounded-full -translate-x-1/2"
							/>
						</div>
					</button>
				</header>

				{/* Menu Panel */}
				<aside
					ref={panelRef}
					className={cn(
						"staggered-menu-panel absolute inset-0 z-10 pointer-events-auto flex flex-col pt-32 pb-10 px-8 sm:px-12 md:px-16 overflow-y-auto w-full h-full shadow-2xl",
					)}
					style={{ background: colors[colors.length - 1], transform: "translateY(-100%)" }}
				>
					<div className="flex-1 flex flex-col justify-between h-full max-w-7xl mx-auto w-full">
						{/* Header Tagline inside Drawer */}
						<div className="sm-info-section mb-6">
							<p className="text-[10px] font-mono tracking-[0.3em] text-[var(--sm-accent)] uppercase mb-1 font-bold">
								THE PIPELINE IS THE PRODUCT
							</p>
							<div className="w-12 h-px bg-white/10" />
						</div>

						{/* Navigation links with sliding glide hover pill */}
						<nav className="my-auto relative">
							<ul
								className="flex flex-col gap-3 list-none p-0 m-0 relative"
								onMouseLeave={() => setHoveredIndex(null)}
							>
								{items.map((item, idx) => (
									<li
										key={item.label}
										className="overflow-hidden relative py-2.5 rounded-lg group cursor-pointer"
										onMouseEnter={() => setHoveredIndex(idx)}
									>
										<AnimatePresence>
											{hoveredIndex === idx && (
												<motion.div
													layoutId="menu-hover-bg"
													className="absolute inset-y-0 left-[-12px] right-[-12px] bg-white/[0.04] border-l-2 border-[var(--sm-accent)] rounded-r-lg -z-10"
													initial={{ opacity: 0 }}
													animate={{ opacity: 1 }}
													exit={{ opacity: 0 }}
													transition={{
														type: "spring",
														stiffness: 380,
														damping: 32,
													}}
												/>
											)}
										</AnimatePresence>

										<Link
											// biome-ignore lint/suspicious/noExplicitAny: dynamic routes require type casting for TanStack Router to compile
											to={item.link as any}
											onClick={toggleMenu}
											className="flex items-baseline gap-4 no-underline focus:outline-none w-full group"
											aria-label={item.ariaLabel}
										>
											{displayItemNumbering && (
												<span className="text-xs font-mono font-bold text-white/20 translate-y-[-0.6rem] transition-colors group-hover:text-[var(--sm-accent)] group-[.active]:text-[var(--sm-accent)] shrink-0">
													{(idx + 1).toString().padStart(2, "0")}
												</span>
											)}

											{/* Active indicator dot */}
											<span className="w-1.5 h-1.5 rounded-full bg-[var(--sm-accent)] opacity-0 group-[.active]:opacity-100 transition-opacity duration-300 self-center mr-1 shrink-0" />

											{/* Kinetic slide-up text effect */}
											<span className="sm-panel-itemLabel inline-block font-black text-4xl sm:text-5xl md:text-6xl text-[#ebebeb] group-hover:text-[var(--sm-accent)] group-[.active]:text-[var(--sm-accent)] uppercase tracking-tighter transition-all duration-300 relative h-[1.1em] overflow-hidden leading-none select-none">
												<span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
													{item.label}
												</span>
												<span className="absolute left-0 top-full inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full text-[var(--sm-accent)]">
													{item.label}
												</span>
											</span>

											{item.badge && (
												<span className="text-[9px] bg-[#FF6B50]/15 border border-[#FF6B50]/30 px-2 py-0.5 rounded-full text-[#FF6B50] font-mono font-bold tracking-widest uppercase self-center translate-y-[-0.6rem] ml-1 select-none">
													{item.badge}
												</span>
											)}
										</Link>
									</li>
								))}
							</ul>
						</nav>

						{/* Bottom socials & studio info */}
						{displaySocials && socialItems.length > 0 && (
							<div className="sm-info-section pt-8 border-t border-white/5 space-y-6">
								<div>
									<h3 className="sm-socials-title text-[9px] font-mono font-bold uppercase tracking-[0.25em] mb-4 text-white/30">
										CONNECT WITH US
									</h3>
									<ul className="flex flex-wrap gap-x-8 gap-y-2 list-none p-0 m-0">
										{socialItems.map((social) => (
											<li key={social.label}>
												<a
													href={social.link}
													target="_blank"
													rel="noopener noreferrer"
													className="sm-socials-link text-xs font-mono text-white/50 no-underline hover:text-[var(--sm-accent)] transition-colors py-1 inline-block uppercase tracking-wider font-bold"
												>
													{social.label}
												</a>
											</li>
										))}
									</ul>
								</div>

								{/* Living Studio clock and availability status */}
								<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-4 border-t border-white/5 gap-4">
									<div className="flex items-center gap-2">
										<span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
										<span className="text-[9px] font-mono font-bold text-white/40 tracking-wider uppercase">
											STUDIO STATUS: ACTIVE
										</span>
									</div>
									<div className="text-[9px] font-mono text-white/30 tracking-wider uppercase flex items-center gap-1.5">
										<span>NAIROBI, KE</span>
										<span className="w-1 h-1 rounded-full bg-white/20" />
										<span className="text-white/60 font-bold">
											{currentTime}
										</span>
									</div>
								</div>
							</div>
						)}
					</div>
				</aside>
			</div>
		</div>
	);
};

export default StaggeredMenu;
