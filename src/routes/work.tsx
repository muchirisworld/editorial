import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { InteractiveSandbox } from "@/components/compositions/InteractiveSandbox";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/work")({ component: WorksPage });

/* ─── Data ─── */
const PROJECTS = [
	{
		slug: "email-emily",
		title: "Email Emily",
		company: "Almabase",
		description: "AI email builder & automated campaign pipeline",
		image:
			"https://framerusercontent.com/images/aHaWQYLedKAgFgBVDIsYTikxfWQ.png",
		category: "automation",
		tags: ["React", "AI Integration", "CRM Sync", "Email Templates"],
	},
	{
		slug: "admin-navigation",
		title: "Navigation Redesign",
		company: "Almabase",
		description:
			"Designing enterprise SaaS navigation & design system architectures",
		image:
			"https://framerusercontent.com/images/Yd7bmlYMlhNPdvDcvqQ1BuekW5E.png",
		category: "design",
		tags: ["SaaS UX", "Design Tokens", "TypeScript", "Performance"],
	},
	{
		slug: "fund-catalogue",
		title: "Fund Catalogue",
		company: "Almabase",
		description: "High-volume fundraising experience & donor checkouts",
		image:
			"https://framerusercontent.com/images/d1COvSSaVB9z7CfFXmAuXPIKvY.png",
		category: "automation",
		tags: ["Stripe", "Checkout Flow", "Donor Analytics", "Headless CMS"],
	},
];

const ARCHIVE_ITEMS = [
	{
		title: "unprompted.in",
		category: "Studio Site",
		image: "https://framerusercontent.com/images/sWMyVYc484NZIMEFt8UcJyUZo.png",
	},
	{
		title: "spatial pipelines",
		category: "Operational Tool",
		image:
			"https://framerusercontent.com/images/iIfvBX8XDhZxf9izUCM49bszTKc.png",
	},
	{
		title: "flow engine",
		category: "Framer Library",
		image:
			"https://framerusercontent.com/images/QoUtJaFJwjzpmlgRuB8m0Vn8Nok.png",
	},
	{
		title: "stack module",
		category: "React Component",
		image:
			"https://framerusercontent.com/images/jjkrMnAbsXvhA8btzWmFDfTVL6I.png",
	},
];

type FilterType = "all" | "design" | "automation";

function WorksPage() {
	const mainRef = useRef<HTMLDivElement>(null);
	const titleRef = useRef<HTMLHeadingElement>(null);
	const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
	const archiveWrapRef = useRef<HTMLDivElement>(null);
	const archiveContentRef = useRef<HTMLDivElement>(null);

	const [filter, setFilter] = useState<FilterType>("all");

	const filteredProjects = PROJECTS.filter(
		(p) => filter === "all" || p.category === filter,
	);

	useEffect(() => {
		const ctx = gsap.context(() => {
			/* Entrance animation */
			if (titleRef.current) {
				gsap.from(titleRef.current, {
					y: 50,
					opacity: 0,
					duration: 1,
					ease: "power3.out",
				});
			}

			/* Project cards animation */
			cardRefs.current.forEach((el) => {
				if (!el) return;
				gsap.from(el, {
					y: 60,
					opacity: 0,
					duration: 0.9,
					ease: "power2.out",
					scrollTrigger: {
						trigger: el,
						start: "top 88%",
					},
				});
			});

			/* Expanding circle clip-path transition */
			if (archiveWrapRef.current) {
				gsap.to(archiveWrapRef.current, {
					"--clip": "150%",
					ease: "none",
					scrollTrigger: {
						trigger: archiveWrapRef.current,
						start: "top 80%",
						end: "top 20%",
						scrub: 1,
					},
				});
			}

			/* Archive content fade */
			if (archiveContentRef.current) {
				gsap.from(archiveContentRef.current.children, {
					y: 50,
					opacity: 0,
					duration: 0.8,
					stagger: 0.12,
					ease: "power2.out",
					scrollTrigger: {
						trigger: archiveContentRef.current,
						start: "top 75%",
					},
				});
			}
		}, mainRef);

		return () => ctx.revert();
	}, []);

	// Re-trigger cards animation when filter changes
	useEffect(() => {
		const cards = cardRefs.current.filter((c) => c !== null);
		if (cards.length > 0) {
			gsap.killTweensOf(cards);
			gsap.fromTo(
				cards,
				{ y: 30, opacity: 0 },
				{ y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" },
			);
		}
	}, [filter]);

	return (
		<div ref={mainRef} className="relative z-10 pt-28">
			{/* Page Header & Filters */}
			<header className="mb-12 section-padding flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
				<h1
					ref={titleRef}
					className="leading-none"
					style={{
						fontFamily: "var(--font-heading)",
						fontWeight: 600,
						fontSize: "clamp(36px, 8vw, 76px)",
						letterSpacing: "-0.05em",
					}}
				>
					<span
						style={{
							fontFamily: "var(--font-serif)",
							fontStyle: "italic",
							fontWeight: 400,
							letterSpacing: "-0.03em",
						}}
					>
						Selected
					</span>
					<span className="ml-4">Works</span>
				</h1>

				{/* Categorization filter */}
				<div className="flex gap-2">
					<button
						onClick={() => setFilter("all")}
						className={`px-4 py-2 text-xs rounded-full border transition-all cursor-pointer bg-transparent ${
							filter === "all"
								? "border-black font-semibold"
								: "border-black/[0.08] hover:border-black/30 text-muted-foreground"
						}`}
						style={{ fontFamily: "var(--font-body)" }}
						type="button"
					>
						(All)
					</button>
					<button
						onClick={() => setFilter("design")}
						className={`px-4 py-2 text-xs rounded-full border transition-all cursor-pointer bg-transparent ${
							filter === "design"
								? "border-black font-semibold"
								: "border-black/[0.08] hover:border-black/30 text-muted-foreground"
						}`}
						style={{ fontFamily: "var(--font-body)" }}
						type="button"
					>
						(Design Focus)
					</button>
					<button
						onClick={() => setFilter("automation")}
						className={`px-4 py-2 text-xs rounded-full border transition-all cursor-pointer bg-transparent ${
							filter === "automation"
								? "border-black font-semibold"
								: "border-black/[0.08] hover:border-black/30 text-muted-foreground"
						}`}
						style={{ fontFamily: "var(--font-body)" }}
						type="button"
					>
						(Systems Focus)
					</button>
				</div>
			</header>

			{/* Composed case study interactive sandbox */}
			<section className="section-padding pb-16">
				<InteractiveSandbox />
			</section>

			{/* Project Catalog List */}
			<section className="section-padding pb-24 min-h-[400px]">
				<div className="border-b border-black/[0.08] pb-4 mb-12">
					<span className="text-xs uppercase tracking-widest text-muted-foreground font-body">
						Catalog List
					</span>
					<h2 className="text-2xl font-medium mt-1 font-heading tracking-tight">
						Structured Chronicles
					</h2>
				</div>

				<div className="flex flex-col gap-16">
					{filteredProjects.map((project, i) => (
						<div
							key={project.slug}
							ref={(el) => {
								cardRefs.current[i] = el;
							}}
						>
							<Link
								to="/case-study/$id"
								params={{ id: project.slug }}
								className="group block"
							>
								{/* Image container */}
								<div className="relative overflow-hidden rounded-lg aspect-[16/10] bg-[#e5e5e5]">
									<img
										src={project.image}
										alt={project.title}
										className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.03]"
									/>

									{/* Tech tag overlays */}
									<div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
										<div className="flex flex-wrap gap-2">
											{project.tags.map((tag) => (
												<span
													key={tag}
													className="text-[11px] font-medium bg-white/10 backdrop-blur-md text-white border border-white/15 px-3 py-1.5 rounded-full"
													style={{ fontFamily: "var(--font-body)" }}
												>
													{tag}
												</span>
											))}
										</div>
									</div>
								</div>

								{/* Card info */}
								<div className="mt-4 flex items-start justify-between gap-4">
									<div>
										<h3
											className="text-sm font-semibold"
											style={{
												fontFamily: "var(--font-body)",
												color: "var(--color-text)",
											}}
										>
											{project.title}
										</h3>
										<p className="label-text mt-1">{project.description}</p>
									</div>
									<span className="label-text shrink-0">{project.company}</span>
								</div>
							</Link>
						</div>
					))}
				</div>
			</section>

			{/* ═══ Archive Section (Dark Mode Transition) ═══ */}
			<section className="relative">
				{/* Circle clip-path transition wrapper */}
				<div
					ref={archiveWrapRef}
					className="relative"
					style={
						{
							"--clip": "0%",
							clipPath: "circle(var(--clip) at 50% 50%)",
							backgroundColor: "#000",
						} as React.CSSProperties
					}
				>
					<div className="relative z-10 px-6 md:px-10 py-28 md:py-40">
						<div ref={archiveContentRef}>
							{/* Archive heading */}
							<h2
								className="text-center text-white mb-2"
								style={{
									fontFamily: "var(--font-heading)",
									fontWeight: 400,
									fontSize: "clamp(40px, 6vw, 76px)",
									letterSpacing: "-0.05em",
								}}
							>
								Archive
							</h2>

							{/* "Digital" stroke heading */}
							<p
								className="text-center mb-16 md:mb-24 select-none"
								style={{
									fontFamily: "var(--font-serif)",
									fontStyle: "italic",
									fontSize: "clamp(80px, 20vw, 280px)",
									letterSpacing: "-0.05em",
									lineHeight: 0.84,
									WebkitTextStrokeWidth: "1px",
									WebkitTextStrokeColor: "rgba(255,255,255,0.3)",
									color: "transparent",
								}}
							>
								Digital
							</p>

							{/* Archive grid */}
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
								{ARCHIVE_ITEMS.map((item) => (
									<div key={item.title} className="group cursor-pointer">
										<div className="relative overflow-hidden rounded-xl aspect-[4/3] bg-[#111]">
											<img
												src={item.image}
												alt={item.title}
												loading="lazy"
												className="w-full h-full object-cover filter grayscale transition-all duration-600 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:grayscale-0 group-hover:scale-[1.03]"
											/>
										</div>
										<div className="mt-3 flex items-center justify-between">
											<span
												className="text-sm text-white"
												style={{ fontFamily: "var(--font-body)" }}
											>
												({item.title})
											</span>
											<span
												className="text-sm"
												style={{
													fontFamily: "var(--font-body)",
													color: "rgb(120,120,120)",
												}}
											>
												{item.category}
											</span>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
