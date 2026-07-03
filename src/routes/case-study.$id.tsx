import { useEffect, useRef } from "react";
import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/case-study/$id")({
	component: CaseStudyPage,
});

interface Section {
	title: string;
	content: string;
}

interface CaseStudy {
	title: string;
	company: string;
	role: string;
	duration: string;
	description: string;
	heroImage: string;
	overview: string;
	challenge: string;
	solution: string;
	sections: Section[];
}

const CASE_STUDIES: Record<string, CaseStudy> = {
	"email-emily": {
		title: "Email Emily",
		company: "Almabase",
		role: "Design & Engineering Partner",
		duration: "2024",
		description: "Automated email builder & campaign pipeline",
		heroImage:
			"https://framerusercontent.com/images/aHaWQYLedKAgFgBVDIsYTikxfWQ.png",
		overview:
			"Email Emily is an automated campaign builder designed for advancement professionals in higher education. The Company collaborated with Almabase to design and engineer the interface, streamlining the campaign creation process by leveraging structured layout grids to generate, edit, and optimize email campaigns for alumni engagement and fundraising.",
		challenge:
			"Advancement professionals spend significant time crafting personalized emails for alumni engagement. The existing tools were either too complex for non-technical users or too simplistic to produce professional-quality communications.",
		solution:
			"We designed and built an intuitive component-based interface that guides users through the email creation process. The system uses successful past campaigns to suggest high-performing layouts and send times optimized for engagement.",
		sections: [
			{
				title: "Research & Discovery",
				content:
					"Conducted 20+ user interviews with advancement professionals across universities to map their email workflow pain points and create key target personas.",
			},
			{
				title: "Design System Integration",
				content:
					"Built a comprehensive component library that ensures brand consistency across all generated emails while allowing modular customization.",
			},
			{
				title: "Modular Campaign Editor",
				content:
					"Designed and engineered a modular content composer interface that helps users refine their messaging, structure layout variants, and optimize content layouts for their audience.",
			},
		],
	},
	"admin-navigation": {
		title: "Navigation Redesign",
		company: "Almabase",
		role: "Information Architecture Partner",
		duration: "2023-2024",
		description:
			"Designing enterprise SaaS navigation & design system architectures",
		heroImage:
			"https://framerusercontent.com/images/Yd7bmlYMlhNPdvDcvqQ1BuekW5E.png",
		overview:
			"A complete overhaul of the Almabase admin navigation system to support the platform's growing feature set while maintaining usability, discoverability, and clean interaction aesthetics.",
		challenge:
			"As Almabase grew from a simple alumni directory to a comprehensive advancement platform, the navigation became increasingly cluttered and difficult to use. Users struggled to find features they needed.",
		solution:
			"We redesigned the information architecture from the ground up, introducing a modular navigation system that scales with the product while keeping frequently-used features easily accessible.",
		sections: [
			{
				title: "Information Architecture Audit",
				content:
					"Mapped the entire product surface area and identified navigation patterns that were causing confusion and increased support tickets.",
			},
			{
				title: "Progressive Disclosure",
				content:
					"Implemented a layered navigation model that reveals complexity gradually, keeping the interface clean for casual users while powerful for power users.",
			},
			{
				title: "Scalable Framework",
				content:
					"Created a navigation framework that can accommodate new features and modules without requiring structural changes to the navigation itself.",
			},
		],
	},
	"fund-catalogue": {
		title: "Fund Catalogue",
		company: "Almabase",
		role: "Design & Engineering Partner",
		duration: "2022-2023",
		description: "High-volume fundraising experience & donor checkouts",
		heroImage:
			"https://framerusercontent.com/images/d1COvSSaVB9z7CfFXmAuXPIKvY.png",
		overview:
			"A redesigned fund catalogue experience that helps donors discover and contribute to fundraising campaigns across universities, powered by custom filtering and checkout integrations.",
		challenge:
			"Universities manage hundreds of funds simultaneously, making it difficult for donors to find causes they care about. The existing catalogue was a simple list that didn't scale.",
		solution:
			"We designed a rich, filterable catalogue experience with smart categorization, search, and personalized fund recommendations based on donor history and interests.",
		sections: [
			{
				title: "Donor Research",
				content:
					"Analyzed donor behavior data and conducted interviews to understand how alumni choose which funds to support.",
			},
			{
				title: "Smart Filtering",
				content:
					"Designed an intelligent filtering system that combines categorical filters with recommendations to surface relevant funds.",
			},
			{
				title: "Giving Experience",
				content:
					"Streamlined the donation flow to reduce friction and increase completion rates, with support for recurring gifts and fund splitting.",
			},
		],
	},
};

function CaseStudyPage() {
	const { id } = useParams({ from: "/case-study/$id" });
	const data = CASE_STUDIES[id];

	const mainRef = useRef<HTMLDivElement>(null);
	const navRef = useRef<HTMLElement>(null);
	const imageRef = useRef<HTMLImageElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!data) return;

		const ctx = gsap.context(() => {
			/* Sticky nav background */
			ScrollTrigger.create({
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

			/* Hero image parallax */
			if (imageRef.current) {
				gsap.to(imageRef.current, {
					yPercent: 12,
					ease: "none",
					scrollTrigger: {
						trigger: imageRef.current,
						start: "top top",
						end: "bottom top",
						scrub: true,
					},
				});
			}

			/* Fade in content sections */
			if (contentRef.current) {
				const children = contentRef.current.querySelectorAll(".fade-section");
				children.forEach((sec) => {
					gsap.from(sec, {
						y: 40,
						opacity: 0,
						duration: 0.8,
						ease: "power2.out",
						scrollTrigger: {
							trigger: sec,
							start: "top 85%",
						},
					});
				});
			}
		}, mainRef);

		// Scroll to top on mount
		window.scrollTo(0, 0);

		return () => ctx.revert();
	}, [data]);

	if (!data) {
		return (
			<div className="min-h-screen flex flex-col items-center justify-center bg-[#f1f1f1] px-4 text-center">
				<h1
					className="text-2xl font-semibold mb-4"
					style={{ fontFamily: "var(--font-heading)" }}
				>
					Project not found
				</h1>
				<Link
					to="/"
					className="text-sm font-medium hover:opacity-60 transition-opacity underline"
					style={{ fontFamily: "var(--font-body)" }}
				>
					Back to Home
				</Link>
			</div>
		);
	}

	return (
		<div
			ref={mainRef}
			className="relative min-h-screen bg-[#f1f1f1] text-[#181818]"
		>
			{/* ═══ Background Column Lines ═══ */}
			<div className="fixed inset-0 pointer-events-none z-0 section-padding">
				<div className="relative h-full w-full flex justify-between">
					<div className="w-px h-full bg-[rgba(0,0,0,0.07)]" />
					<div className="w-px h-full bg-[rgba(0,0,0,0.07)]" />
					<div className="w-px h-full bg-[rgba(0,0,0,0.07)]" />
					<div className="w-px h-full bg-[rgba(0,0,0,0.07)]" />
				</div>
			</div>

			{/* ═══ Navigation ═══ */}
			<nav
				ref={navRef}
				className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 h-14 transition-colors duration-300"
				style={{ backgroundColor: "transparent" }}
			>
				<Link to="/" className="nav-link cursor-pointer">
					(Home)
				</Link>

				<div className="flex items-center gap-5">
					<a href="/#about" className="nav-link cursor-pointer">
						(Manifesto)
					</a>
					<a href="/#contact" className="nav-link cursor-pointer">
						(Contact)
					</a>
				</div>
			</nav>

			{/* ═══ Hero Image Section ═══ */}
			<section className="relative w-full aspect-[16/10] overflow-hidden bg-[#e5e5e5] pt-14">
				<img
					ref={imageRef}
					src={data.heroImage}
					alt={data.title}
					className="w-full h-full object-cover scale-[1.05]"
				/>
			</section>

			{/* ═══ Content Wrapper ═══ */}
			<div ref={contentRef} className="relative z-10 section-padding py-16 md:py-24">
				{/* Title and Metadata */}
				<div className="fade-section mb-16">
					<h1
						className="leading-none mb-4"
						style={{
							fontFamily: "var(--font-heading)",
							fontWeight: 600,
							fontSize: "clamp(32px, 6vw, 64px)",
							letterSpacing: "-0.05em",
						}}
					>
						{data.title}
					</h1>
					<div className="flex flex-wrap gap-x-8 gap-y-2 mt-6">
						<div>
							<span className="label-text block text-xs uppercase tracking-wider">
								Client
							</span>
							<span
								className="text-sm font-semibold mt-1 block"
								style={{ fontFamily: "var(--font-body)" }}
							>
								{data.company}
							</span>
						</div>
						<div>
							<span className="label-text block text-xs uppercase tracking-wider">
								Role
							</span>
							<span
								className="text-sm font-semibold mt-1 block"
								style={{ fontFamily: "var(--font-body)" }}
							>
								{data.role}
							</span>
						</div>
						<div>
							<span className="label-text block text-xs uppercase tracking-wider">
								Duration
							</span>
							<span
								className="text-sm font-semibold mt-1 block"
								style={{ fontFamily: "var(--font-body)" }}
							>
								{data.duration}
							</span>
						</div>
					</div>
					<p
						className="label-text mt-8 text-lg max-w-2xl"
						style={{ lineHeight: 1.5 }}
					>
						{data.description}
					</p>
				</div>

				<div
					className="w-full h-px mb-12"
					style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
				/>

				{/* Overview Section */}
				<div className="fade-section grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
					<h2
						className="text-sm font-semibold uppercase tracking-wider"
						style={{ fontFamily: "var(--font-body)" }}
					>
						Overview
					</h2>
					<div className="md:col-span-2">
						<p className="body-text" style={{ fontSize: "15px", lineHeight: 1.7 }}>
							{data.overview}
						</p>
					</div>
				</div>

				<div
					className="w-full h-px mb-12"
					style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
				/>

				{/* Challenge & Solution */}
				<div className="fade-section grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
					<div>
						<h3
							className="text-sm font-semibold uppercase tracking-wider mb-4"
							style={{ fontFamily: "var(--font-body)" }}
						>
							The Challenge
						</h3>
						<p className="body-text" style={{ lineHeight: 1.6 }}>
							{data.challenge}
						</p>
					</div>
					<div>
						<h3
							className="text-sm font-semibold uppercase tracking-wider mb-4"
							style={{ fontFamily: "var(--font-body)" }}
						>
							Our Solution
						</h3>
						<p className="body-text" style={{ lineHeight: 1.6 }}>
							{data.solution}
						</p>
					</div>
				</div>

				{/* Custom sections */}
				{data.sections.map((sec, index) => (
					<div key={sec.title}>
						<div
							className="w-full h-px mb-12"
							style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
						/>
						<div className="fade-section grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
							<div className="flex gap-4">
								<span
									className="label-text font-mono text-sm"
									style={{ opacity: 0.5 }}
								>
									0{index + 1}
								</span>
								<h2
									className="text-sm font-semibold uppercase tracking-wider"
									style={{ fontFamily: "var(--font-body)" }}
								>
									{sec.title}
								</h2>
							</div>
							<div className="md:col-span-2">
								<p className="body-text" style={{ lineHeight: 1.6 }}>
									{sec.content}
								</p>
							</div>
						</div>
					</div>
				))}

				{/* Back link */}
				<div className="fade-section pt-10 border-t border-[rgba(0,0,0,0.1)]">
					<Link
						to="/"
						hash="works"
						className="inline-flex items-center gap-2 text-sm font-medium hover:opacity-60 transition-opacity"
						style={{ fontFamily: "var(--font-body)" }}
					>
						← Back to Works
					</Link>
				</div>
			</div>

			{/* ═══ Footer ═══ */}
			<section className="relative" style={{ backgroundColor: "#000" }}>
				<div className="px-6 md:px-10 py-20 md:py-32">
					<p
						className="text-center mb-12 md:mb-16"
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

				<div
					className="flex items-center justify-center h-9"
					style={{
						borderTop: "1px solid rgba(255,255,255,0.1)",
					}}
				>
					<span
						className="text-sm"
						style={{
							fontFamily: "var(--font-body)",
							color: "rgb(120,120,120)",
						}}
					>
						The Company Studio ✤ © 2026
					</span>
				</div>
			</section>
		</div>
	);
}
