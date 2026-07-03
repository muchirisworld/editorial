import { useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CompositionIndex } from "@/components/compositions/CompositionIndex";
import { Sparkles, Cpu, Calendar, Lock, ArrowRight, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/")({ component: Home });

/* ─── Data ─── */
const FEATURED_PROJECTS = [
	{
		slug: "email-emily",
		title: "Email Emily",
		company: "Almabase",
		description: "AI email builder & automated campaign pipeline",
		image:
			"https://framerusercontent.com/images/aHaWQYLedKAgFgBVDIsYTikxfWQ.png",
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
		tags: ["SaaS UX", "Design Tokens", "TypeScript", "Performance"],
	},
	{
		slug: "fund-catalogue",
		title: "Fund Catalogue",
		company: "Almabase",
		description: "High-volume fundraising experience & donor checkouts",
		image:
			"https://framerusercontent.com/images/d1COvSSaVB9z7CfFXmAuXPIKvY.png",
		tags: ["Stripe", "Checkout Flow", "Donor Analytics", "Headless CMS"],
	},
];

const PROCESS_STEPS = [
	{
		number: "01",
		title: "Audit & Scoping",
		desc: "We analyze your administrative bottlenecks, manual paperwork, and current CRM setup to map out a clear operational pipeline.",
	},
	{
		number: "02",
		title: "Visual Design",
		desc: "We prototype premium web interfaces that represent your authority, focusing on layout grids, typography, and motion aesthetics.",
	},
	{
		number: "03",
		title: "Systems Build",
		desc: "We write clean React frontends and synchronize them with Stripe deposit capture, Cal.com scheduling, and CRM workflows.",
	},
	{
		number: "04",
		title: "Go-Live & Support",
		desc: "We launch your new automated pipeline, providing continuous updates to ensure 100% reliability and zero operational gaps.",
	},
];

function Home() {
	const mainRef = useRef<HTMLDivElement>(null);
	const heroKickerRef = useRef<HTMLDivElement>(null);
	const heroNameRef = useRef<HTMLHeadingElement>(null);
	const heroSubRef = useRef<HTMLParagraphElement>(null);
	const heroCtaRef = useRef<HTMLDivElement>(null);
	const heroVisualRef = useRef<HTMLDivElement>(null);
	const introRef = useRef<HTMLDivElement>(null);
	const worksHeaderRef = useRef<HTMLDivElement>(null);
	const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
	const processRef = useRef<HTMLDivElement>(null);
	const processTitleRef = useRef<HTMLDivElement>(null);
	const teaserRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const ctx = gsap.context(() => {
			/* Hero kicker entrance */
			if (heroKickerRef.current) {
				gsap.from(heroKickerRef.current, {
					y: 20,
					opacity: 0,
					duration: 1,
					ease: "power3.out",
					delay: 0.1,
				});
			}
			/* Hero entrance */
			if (heroNameRef.current) {
				gsap.from(heroNameRef.current, {
					y: 40,
					opacity: 0,
					duration: 1.2,
					ease: "power3.out",
					delay: 0.3,
				});
			}
			if (heroSubRef.current) {
				gsap.from(heroSubRef.current, {
					y: 30,
					opacity: 0,
					duration: 1,
					ease: "power3.out",
					delay: 0.5,
				});
			}
			if (heroCtaRef.current) {
				gsap.from(heroCtaRef.current, {
					y: 20,
					opacity: 0,
					duration: 1,
					ease: "power3.out",
					delay: 0.7,
				});
			}
			if (heroVisualRef.current) {
				gsap.from(heroVisualRef.current, {
					y: 50,
					opacity: 0,
					duration: 1.2,
					ease: "power3.out",
					delay: 0.9,
				});
			}

			/* Intro fade-in */
			if (introRef.current) {
				gsap.from(introRef.current.children, {
					y: 40,
					opacity: 0,
					duration: 0.8,
					stagger: 0.15,
					ease: "power2.out",
					scrollTrigger: {
						trigger: introRef.current,
						start: "top 85%",
					},
				});
			}

			/* Works header */
			if (worksHeaderRef.current) {
				gsap.from(worksHeaderRef.current, {
					y: 30,
					opacity: 0,
					duration: 0.7,
					ease: "power2.out",
					scrollTrigger: {
						trigger: worksHeaderRef.current,
						start: "top 85%",
					},
				});
			}

			/* Project cards */
			cardRefs.current.forEach((card) => {
				if (!card) return;
				gsap.from(card, {
					y: 60,
					opacity: 0,
					duration: 0.9,
					ease: "power2.out",
					scrollTrigger: {
						trigger: card,
						start: "top 88%",
					},
				});
			});

			/* Process visualizer entrance */
			if (processTitleRef.current) {
				gsap.from(processTitleRef.current, {
					y: 30,
					opacity: 0,
					duration: 0.7,
					ease: "power2.out",
					scrollTrigger: {
						trigger: processTitleRef.current,
						start: "top 85%",
					},
				});
			}
			if (processRef.current) {
				const steps = processRef.current.querySelectorAll(".process-card");
				const lines = processRef.current.querySelectorAll(".process-line");

				gsap.from(steps, {
					y: 40,
					opacity: 0,
					duration: 0.8,
					stagger: 0.15,
					ease: "power2.out",
					scrollTrigger: {
						trigger: processRef.current,
						start: "top 80%",
					},
				});

				gsap.from(lines, {
					scaleX: 0,
					transformOrigin: "left center",
					duration: 1.2,
					ease: "power2.inOut",
					scrollTrigger: {
						trigger: processRef.current,
						start: "top 80%",
					},
				});
			}

			/* Teaser section */
			if (teaserRef.current) {
				gsap.from(teaserRef.current.children, {
					y: 40,
					opacity: 0,
					duration: 0.8,
					stagger: 0.12,
					ease: "power2.out",
					scrollTrigger: {
						trigger: teaserRef.current,
						start: "top 80%",
					},
				});
			}
		}, mainRef);

		return () => ctx.revert();
	}, []);

	return (
		<div ref={mainRef} className="relative z-10">
			{/* ═══ Hero Section ═══ */}
			<section className="relative pt-36 pb-24 flex flex-col items-center justify-center px-4 md:px-10 max-w-6xl mx-auto min-h-screen">
				{/* Kicker (Social Proof) */}
				<div
					ref={heroKickerRef}
					className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-black/10 bg-white/60 text-xs font-semibold tracking-wide text-neutral-600 font-body shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
				>
					<span className="relative flex h-2 w-2">
						<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
						<span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
					</span>
					184 design platforms & custom integrations shipped
				</div>

				{/* Main Headline (H1) */}
				<h1
					ref={heroNameRef}
					className="text-center tracking-tight leading-[1.08] max-w-4xl font-heading font-semibold text-neutral-900 select-none"
					style={{
						fontSize: "clamp(36px, 6.5vw, 72px)",
						letterSpacing: "-0.04em",
					}}
				>
					Bespoke web platforms that win clients—and run on{" "}
					<span className="font-serif italic font-normal text-emerald-600">
						autopilot
					</span>
					.
				</h1>

				{/* Description */}
				<p
					ref={heroSubRef}
					className="mt-6 text-sm md:text-base tracking-tight text-center max-w-2xl text-neutral-500 leading-relaxed font-body"
				>
					We design premium web interfaces integrated with Stripe, Cal.com, and CRM workflows to eliminate administrative overhead.
				</p>

				{/* CTAs */}
				<div
					ref={heroCtaRef}
					className="mt-8 flex flex-wrap gap-4 justify-center items-center animate-fade-in-up"
				>
					<Link
						to="/contact"
						className="px-6 py-3.5 bg-black hover:opacity-85 text-white rounded-xl text-xs font-semibold tracking-wide font-body shadow-md transition-all cursor-pointer"
					>
						Start for free
					</Link>
					<a
						href="#works"
						className="px-6 py-3.5 border border-black/[0.08] hover:border-black/30 rounded-xl text-xs font-semibold tracking-wide font-body bg-transparent transition-colors cursor-pointer"
					>
						(Explore Case Studies) →
					</a>
				</div>

				{/* Key Visual (Interactive Ecosystem Dashboard) */}
				<div
					ref={heroVisualRef}
					className="mt-16 w-full max-w-5xl border border-black/[0.05] bg-white/40 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-sm flex flex-col justify-between"
				>
					{/* Visual header */}
					<div className="flex justify-between items-center mb-8 pb-4 border-b border-black/[0.05]">
						<div className="flex items-center gap-2">
							<span className="relative flex h-2 w-2">
								<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
								<span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
							</span>
							<span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground font-body">
								Live Pipeline Preview
							</span>
						</div>
						<span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 font-body">
							Active Output
						</span>
					</div>

					{/* Dashboard metrics */}
					<div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-8">
						<div className="p-6 border border-black/[0.04] bg-white/50 rounded-xl">
							<span className="text-3xl font-semibold font-serif italic text-neutral-800 block mb-1">
								15.4 hrs
							</span>
							<h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2 font-body">
								Saved Weekly / Partner
							</h4>
							<p className="text-xs text-neutral-500 leading-relaxed font-body">
								Automated proposals, checkout flows, and self-scheduling checkouts.
							</p>
						</div>

						<div className="p-6 border border-black/[0.04] bg-white/50 rounded-xl">
							<span className="text-3xl font-semibold font-serif italic text-emerald-600 block mb-1">
								$24,850
							</span>
							<h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2 font-body">
								Live Stripe Captured
							</h4>
							<p className="text-xs text-neutral-500 leading-relaxed font-body">
								Deposits collected automatically upon scheduling approval.
							</p>
						</div>

						<div className="p-6 border border-black/[0.04] bg-white/50 rounded-xl">
							<span className="text-3xl font-semibold font-serif italic text-neutral-800 block mb-1">
								Cal.com
							</span>
							<h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-2 font-body">
								Instant Booking Sync
							</h4>
							<p className="text-xs text-neutral-500 leading-relaxed font-body">
								Zero email ping-pong. Leads qualify themselves before booking.
							</p>
						</div>
					</div>

					{/* Interactive Visual Pipeline Flow */}
					<div className="relative flex flex-col md:flex-row justify-between items-center gap-4 py-6 px-6 border border-black/[0.04] bg-white/50 rounded-xl overflow-hidden">
						{/* Grid backing */}
						<div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.015)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
						
						{/* Steps */}
						<div className="flex items-center gap-3 relative z-10">
							<div className="w-8 h-8 rounded-full border border-black/10 bg-white flex items-center justify-center text-xs font-bold font-body shadow-sm">
								1
							</div>
							<div>
								<span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider font-body">
									Lead Fills Brief
								</span>
								<span className="text-xs font-semibold block text-neutral-700">
									Bespoke Frontend
								</span>
							</div>
						</div>

						{/* Connector line */}
						<div className="hidden md:block flex-1 h-1 bg-neutral-200 relative mx-4 rounded-full overflow-hidden">
							<div className="animate-progress-pulse" />
						</div>

						<div className="flex items-center gap-3 relative z-10">
							<div className="w-8 h-8 rounded-full border border-black/10 bg-white flex items-center justify-center text-xs font-bold font-body shadow-sm">
								2
							</div>
							<div>
								<span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider font-body">
									Stripe Captured
								</span>
								<span className="text-xs font-semibold block text-neutral-700">
									Deposit Verified
								</span>
							</div>
						</div>

						{/* Connector line */}
						<div className="hidden md:block flex-1 h-1 bg-neutral-200 relative mx-4 rounded-full overflow-hidden">
							<div className="animate-progress-pulse [animation-delay:1.25s]" />
						</div>

						<div className="flex items-center gap-3 relative z-10">
							<div className="w-8 h-8 rounded-full border border-black/15 bg-black text-white flex items-center justify-center text-xs font-bold font-body shadow-md">
								3
							</div>
							<div>
								<span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider font-body">
									Cal.com Hook
								</span>
								<span className="text-xs font-semibold block text-neutral-700">
									Scoping Scheduled
								</span>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ═══ Intro Section ═══ */}
			<section className="section-padding py-20 border-t border-[rgba(0,0,0,0.06)] bg-white/20">
				<div
					ref={introRef}
					className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16"
				>
					<p
						className="body-text"
						style={{ fontSize: "16px", lineHeight: 1.6 }}
					>
						We are a design-and-engineering studio helping independent
						professionals, agencies, consultants, creatives, and small service
						businesses turn their online presence into a real{" "}
						<em
							style={{
								fontFamily: "var(--font-serif)",
								fontStyle: "italic",
							}}
						>
							business pipeline
						</em>
						.
					</p>
					<p
						className="body-text"
						style={{ fontSize: "16px", lineHeight: 1.6 }}
					>
						Our philosophy merges the{" "}
						<em
							style={{
								fontFamily: "var(--font-serif)",
								fontStyle: "italic",
							}}
						>
							public-facing layer
						</em>{" "}
						that engages your audience, with the{" "}
						<em
							style={{
								fontFamily: "var(--font-serif)",
								fontStyle: "italic",
							}}
						>
							operational systems
						</em>{" "}
						that keep your business moving behind the scenes.
					</p>
				</div>
			</section>

			{/* ═══ Selected Works ═══ */}
			<section
				id="works"
				className="section-padding py-24 border-t border-[rgba(0,0,0,0.06)]"
			>
				<div
					ref={worksHeaderRef}
					className="flex items-baseline justify-between mb-4"
				>
					<span className="label-text">Featured Builds</span>
					<h2
						className="section-heading"
						style={{
							fontSize: "clamp(32px, 4vw, 48px)",
						}}
					>
						Case Studies
					</h2>
					<span className="label-text hidden md:inline">Selected Builds</span>
				</div>

				<div
					className="w-full h-px mb-12"
					style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
				/>

				<div className="flex flex-col gap-16">
					{FEATURED_PROJECTS.map((project, i) => (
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
								{/* Image container with hover overlays */}
								<div className="relative overflow-hidden rounded-lg aspect-[16/10] bg-[#e5e5e5]">
									<img
										src={project.image}
										alt={project.title}
										loading={i === 0 ? "eager" : "lazy"}
										className="w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.03]"
									/>

									{/* Tech tags overlays showing on card hover */}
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

				<div className="flex justify-center mt-16">
					<Link
						to="/work"
						className="text-sm font-medium hover:opacity-60 transition-opacity underline flex items-center gap-2"
						style={{ fontFamily: "var(--font-body)" }}
					>
						(View All Works) →
					</Link>
				</div>
			</section>

			{/* ═══ Pipeline Process Map Section (New Visual Component) ═══ */}
			<section className="section-padding py-24 border-t border-[rgba(0,0,0,0.06)] bg-white/20">
				<div
					ref={processTitleRef}
					className="flex justify-between items-baseline mb-12"
				>
					<span className="label-text">Methodology</span>
					<h2
						className="section-heading"
						style={{ fontSize: "clamp(32px, 4vw, 48px)" }}
					>
						Our Process
					</h2>
					<span className="label-text hidden md:inline">
						Sequential Execution
					</span>
				</div>

				<div
					ref={processRef}
					className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 relative"
				>
					{PROCESS_STEPS.map((step, idx) => (
						<div
							key={idx}
							className="process-card p-6 border border-black/[0.04] bg-white/45 rounded-xl backdrop-blur-sm relative z-10"
						>
							<div className="flex justify-between items-baseline mb-6">
								<span
									className="text-2xl font-semibold opacity-30 font-mono"
									style={{
										fontFamily: "var(--font-serif)",
										fontStyle: "italic",
									}}
								>
									{step.number}
								</span>
								{idx < 3 && (
									<div className="process-line hidden md:block absolute top-[44px] left-[85%] w-[40%] h-px bg-black/[0.08]" />
								)}
							</div>
							<h3
								className="text-sm font-semibold mb-3"
								style={{ fontFamily: "var(--font-body)" }}
							>
								{step.title}
							</h3>
							<p className="label-text text-xs leading-relaxed">{step.desc}</p>
						</div>
					))}
				</div>
			</section>

			{/* ═══ Capabilities Teaser Section ═══ */}
			<section className="section-padding py-24 border-t border-[rgba(0,0,0,0.06)] bg-white/10">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
					<div>
						<span className="label-text">Our Strategy</span>
						<h2
							className="text-2xl md:text-3xl font-medium mt-2 mb-6"
							style={{ fontFamily: "var(--font-heading)" }}
						>
							Bespoke frontends & robust workflow systems.
						</h2>
						<p className="body-text mb-6">
							We build high-converting websites, booking flows, and custom brand
							designs, backed by lead collection and Stripe integrations that
							keep operational workflows error-free.
						</p>
						<Link
							to="/capabilities"
							className="text-sm font-medium hover:opacity-60 transition-opacity underline"
							style={{ fontFamily: "var(--font-body)" }}
						>
							(Explore Capabilities) →
						</Link>
					</div>

					<div className="p-8 border border-black/[0.05] rounded-xl bg-white/20 backdrop-blur-sm">
						<span
							style={{
								fontFamily: "var(--font-serif)",
								fontStyle: "italic",
								fontSize: "64px",
								lineHeight: 1,
								color: "rgba(0,0,0,0.15)",
							}}
						>
							“
						</span>
						<p
							className="body-text italic -mt-6 mb-4"
							style={{ fontFamily: "var(--font-body)" }}
						>
							The Company didn't just rebuild our public site — they automated
							our entire booking and proposal pipeline. We save hours of admin
							work every single week.
						</p>
						<span
							className="label-text block font-semibold"
							style={{ color: "var(--color-text)" }}
						>
							Almabase Partner
						</span>
					</div>
				</div>
			</section>

			{/* ═══ Manifesto Teaser Section ═══ */}
			<section
				id="teaser-manifesto"
				className="section-padding py-24 border-t border-[rgba(0,0,0,0.06)] bg-white/20"
			>
				<div ref={teaserRef} className="max-w-3xl mx-auto text-center">
					<p
						className="mb-8"
						style={{
							fontFamily: "var(--font-serif)",
							fontStyle: "italic",
							fontSize: "clamp(48px, 8vw, 96px)",
							letterSpacing: "-0.05em",
							lineHeight: 0.9,
							WebkitTextStrokeWidth: "1px",
							WebkitTextStrokeColor: "rgb(194,194,194)",
							color: "transparent",
						}}
					>
						Manifesto
					</p>
					<p
						className="body-text mb-8 text-center"
						style={{ fontSize: "16px", lineHeight: 1.8 }}
					>
						We believe that a website should be more than an online brochure. It
						should be the core engine of your business pipeline. We design and
						engineer premium visual surfaces backed by automation.
					</p>
					<Link
						to="/about"
						className="text-sm font-medium hover:opacity-60 transition-opacity underline"
						style={{ fontFamily: "var(--font-body)" }}
					>
						(Read Our Manifesto) →
					</Link>
				</div>
			</section>

			<div className="bg-white/20 border-y border-[rgba(0,0,0,0.06)]">
				<CompositionIndex />
			</div>
		</div>
	);
}
