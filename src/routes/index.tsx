import { useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { CompositionIndex } from "@/components/compositions/CompositionIndex";
import { Sparkles, Cpu, Calendar, Lock, ArrowRight, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, CustomEase);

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
	const introRef = useRef<HTMLDivElement>(null);
	const worksHeaderRef = useRef<HTMLDivElement>(null);
	const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
	const processRef = useRef<HTMLDivElement>(null);
	const processTitleRef = useRef<HTMLDivElement>(null);
	const teaserRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		// Check if we already loaded in this session to skip loader animations
		const hasLoadedSession = typeof window !== "undefined" && sessionStorage.getItem("hasLoadedPreloader") === "true";

		const ctx = gsap.context(() => {
			// Register CustomEase
			CustomEase.create("hop", "M0,0 C0.05,0 0.1,0.1 0.15,0.3 C0.25,0.7 0.35,0.9 0.45,0.95 C0.55,0.98 0.7,1 1,1");

			if (hasLoadedSession) {
				// Instant reveal:
				// Hide loader container
				gsap.set(".loader-container", { display: "none" });
				// Set all grid components to their final states immediately
				gsap.set(".grid-line-v", { scaleY: 1 });
				gsap.set(".grid-line-h", { scaleX: 1 });
				gsap.set(".hero-grid-nav-item", { y: "0%" });
				gsap.set(".hero-grid-middle-left, .hero-grid-middle-right", { opacity: 1 });
				gsap.set(".hero-grid-headline-container .line h1", { y: "0%" });
				gsap.set(".hero-grid-desc-container .line p", { y: "0%" });
				gsap.set(".hero-grid-cta-wrapper", { opacity: 1, scale: 1 });
			} else {
				// Preloader Sequence Timeline
				const tl = gsap.timeline({
					delay: 0.5,
					defaults: { ease: "hop", duration: 1.5 },
					onComplete: () => {
						if (typeof window !== "undefined") {
							sessionStorage.setItem("hasLoadedPreloader", "true");
						}
						// Clean up loader container
						gsap.set(".loader-container", { display: "none" });
					}
				});

				// Step 1: The Digit Counter
				// Target each count's digits. Animate them one by one.
				const countContainers = document.querySelectorAll(".loader-count");
				countContainers.forEach((container) => {
					const digits = container.querySelectorAll(".loader-digit");
					// Slide them in and out sequentially
					digits.forEach((digit, digitIdx) => {
						// Slide in from 100% to 0%
						tl.to(digit, { y: "0%", duration: 0.4, ease: "hop" }, `count-${digitIdx}`);
						
						// If there is a previous digit, slide it out to -100%
						if (digitIdx > 0) {
							tl.to(digits[digitIdx - 1], { y: "-100%", duration: 0.4, ease: "hop" }, `count-${digitIdx}`);
						}
					});
				});

				// Add label for when counting is complete
				tl.addLabel("count-out", "+=0.3");

				// Wait a bit, then animate the final digits out of their masked containers
				countContainers.forEach((container, containerIdx) => {
					const digits = container.querySelectorAll(".loader-digit");
					const lastDigit = digits[digits.length - 1];
					tl.to(lastDigit, { 
						y: "-100%", 
						duration: 0.6, 
						ease: "hop" 
					}, `count-out+=${containerIdx * 0.08}`);
				});

				// Step 2: Dismissing the Loading State
				tl.to(".loader-spinner-container", {
					opacity: 0,
					duration: 0.5,
					ease: "power2.out"
				}, "count-out");

				// Step 3: Intro Logo Reveal (opposite horizontal sliding)
				tl.to("#word-1 h1", { x: "0%", duration: 1.2, ease: "hop" });
				tl.to("#word-2 h1", { x: "0%", duration: 1.2, ease: "hop" }, "<");

				// Step 4: Divider Line Growth
				tl.to(".loader-divider", { scaleY: 1, duration: 1.0, ease: "hop" }, "-=0.8");

				// Step 5: Divider Fade
				tl.to(".loader-divider", { opacity: 0, duration: 0.6, ease: "power2.out" }, "+=0.3");

				// Step 6: Logo Dismissal (opposite vertical sliding)
				tl.to("#word-1 h1", { y: "110%", duration: 1.0, ease: "hop" }, "<");
				tl.to("#word-2 h1", { y: "-110%", duration: 1.0, ease: "hop" }, "<");

				// Step 7: The Main Page Reveal (blocks slide up)
				tl.to(".loader-block", {
					clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
					duration: 1.3,
					ease: "hop",
					stagger: 0.15
				}, "+=0.2");

				// Step 8: Scale grid lines in
				tl.to(".grid-line-v", { scaleY: 1, duration: 1.2, ease: "power3.out", stagger: 0.1 }, "<");
				tl.to(".grid-line-h", { scaleX: 1, duration: 1.2, ease: "power3.out", stagger: 0.1 }, "<");

				// Step 9: Interface Cascading Reveal
				tl.to(".hero-grid-nav-item", {
					y: "0%",
					duration: 1.0,
					ease: "hop",
					stagger: 0.08
				}, "-=0.8");

				tl.to(".hero-grid-middle-left, .hero-grid-middle-right", {
					opacity: 1,
					duration: 0.8,
					ease: "power2.out"
				}, "-=0.6");

				tl.to(".hero-grid-headline-container .line h1", {
					y: "0%",
					duration: 1.2,
					ease: "hop",
					stagger: 0.12
				}, "-=0.6");

				// Step 10: Call-To-Action Reveal
				tl.to(".hero-grid-desc-container .line p", {
					y: "0%",
					duration: 1.2,
					ease: "hop",
					stagger: 0.1
				}, "-=0.8");

				tl.to(".hero-grid-cta-wrapper", {
					opacity: 1,
					scale: 1,
					duration: 1.0,
					ease: "hop"
				}, "-=0.8");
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
			{/* ═══ Preloader Overlay ═══ */}
			<div className="loader-container">
				<div className="loader-overlay">
					<div className="loader-block" />
					<div className="loader-block" />
				</div>
				<div className="loader-content">
					<div className="loader-logo">
						<div id="word-1" className="logo-word-wrapper">
							<h1><span>THE</span></h1>
						</div>
						<div id="word-2" className="logo-word-wrapper">
							<h1>COMPANY</h1>
						</div>
					</div>
					<div className="loader-divider" />
				</div>
				<div className="loader-bottom">
					<div className="loader-spinner-container">
						<div className="loader-spinner animate-spin" />
					</div>
					<div className="loader-counter">
						<div className="loader-count">
							<div className="loader-digit"><h1>0</h1></div>
							<div className="loader-digit"><h1>1</h1></div>
							<div className="loader-digit"><h1>2</h1></div>
						</div>
						<div className="loader-count">
							<div className="loader-digit"><h1>0</h1></div>
							<div className="loader-digit"><h1>2</h1></div>
							<div className="loader-digit"><h1>4</h1></div>
						</div>
						<div className="loader-count">
							<div className="loader-digit"><h1>0</h1></div>
							<div className="loader-digit"><h1>3</h1></div>
							<div className="loader-digit"><h1>6</h1></div>
						</div>
						<div className="loader-count">
							<div className="loader-digit"><h1>0</h1></div>
							<div className="loader-digit"><h1>5</h1></div>
							<div className="loader-digit"><h1>8</h1></div>
						</div>
						<div className="loader-count">
							<div className="loader-digit"><h1>0</h1></div>
							<div className="loader-digit"><h1>7</h1></div>
							<div className="loader-digit"><h1>9</h1></div>
						</div>
					</div>
				</div>
			</div>

			{/* ═══ Hero Section (Redesigned Grid Layout) ═══ */}
			<section className="hero-grid-container">
				{/* Dash Grid Lines */}
				<div className="grid-line-v" style={{ left: "20%" }} />
				<div className="grid-line-v" style={{ left: "40%" }} />
				<div className="grid-line-v" style={{ left: "60%" }} />
				<div className="grid-line-v" style={{ left: "80%" }} />
				<div className="grid-line-h" style={{ top: "80px" }} />
				<div className="grid-line-h" style={{ bottom: "280px" }} />

				{/* Row 1: Header/Navigation */}
				<header className="hero-grid-nav">
					<div className="hero-grid-nav-item logo-item">
						<Link to="/">THE COMPANY<span>✤</span></Link>
					</div>
					<div className="hero-grid-nav-item">
						<Link to="/capabilities" className="nav-link font-semibold uppercase text-xs tracking-wider">(Capabilities)</Link>
					</div>
					<div className="hero-grid-nav-item">
						<Link to="/work" className="nav-link font-semibold uppercase text-xs tracking-wider">(Works)</Link>
					</div>
					<div className="hero-grid-nav-item">
						<Link to="/about" className="nav-link font-semibold uppercase text-xs tracking-wider">(Manifesto)</Link>
					</div>
					<div className="hero-grid-nav-item contact-item">
						<Link to="/contact" className="nav-link font-semibold uppercase text-xs tracking-wider font-bold">(Contact)</Link>
					</div>
				</header>

				{/* Row 2: Middle details */}
				<div className="hero-grid-middle">
					<div className="hero-grid-middle-left uppercase text-neutral-400 font-bold select-none">
						DESIGN & ENGINEERING<br />SHIPPED ON AUTOPILOT
					</div>
					<div className="hero-grid-middle-right select-none uppercase font-bold text-neutral-700">
						<span>(SCROLL DOWN)</span>
						<span className="relative flex h-2 w-2">
							<span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
							<span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
						</span>
					</div>
				</div>

				{/* Row 3: Bottom copy */}
				<div className="hero-grid-bottom">
					<div className="hero-grid-headline-container">
						<div className="line">
							<h1>Meet The</h1>
						</div>
						<div className="line">
							<h1><span>Company</span>.</h1>
						</div>
					</div>
					
					<div className="hero-grid-desc-container">
						<div className="line">
							<p>
								We design and build bespoke web platforms, empowering you to automate workflows, capture leads, and scale faster—<span className="highlight">eliminating administrative overhead</span>.
							</p>
						</div>
						<div className="hero-grid-cta-wrapper">
							<Link
								to="/contact"
								className="inline-block px-6 py-3 bg-black hover:opacity-85 text-white rounded-full text-xs font-semibold tracking-wide font-body transition-all"
							>
								Start for free
							</Link>
						</div>
					</div>
				</div>
			</section>

			{/* ═══ Intro Section ═══ */}
			<section className="section-padding py-20 border-t border-border-subtle bg-white/20">
				<div
					ref={introRef}
					className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16"
				>
					<p className="body-text-lg">
						We are a design-and-engineering studio helping independent
						professionals, agencies, consultants, creatives, and small service
						businesses turn their online presence into a real{" "}
						<em className="serif-accent">
							business pipeline
						</em>
						.
					</p>
					<p className="body-text-lg">
						Our philosophy merges the{" "}
						<em className="serif-accent">
							public-facing layer
						</em>{" "}
						that engages your audience, with the{" "}
						<em className="serif-accent">
							operational systems
						</em>{" "}
						that keep your business moving behind the scenes.
					</p>
				</div>
			</section>

			{/* ═══ Selected Works ═══ */}
			<section
				id="works"
				className="section-padding py-24 border-t border-border-subtle"
			>
				<div
					ref={worksHeaderRef}
					className="flex items-baseline justify-between mb-4"
				>
					<span className="label-text">Featured Builds</span>
					<h2 className="section-heading">
						Case Studies
					</h2>
					<span className="label-text hidden md:inline">Selected Builds</span>
				</div>

				<div className="divider mb-12" />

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
													className="text-[11px] font-medium bg-white/10 backdrop-blur-md text-white border border-white/15 px-3 py-1.5 rounded-full font-body"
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
										<h3 className="text-sm font-semibold font-body text-foreground">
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
						className="text-sm font-medium hover:opacity-60 transition-opacity underline flex items-center gap-2 font-body"
					>
						(View All Works) →
					</Link>
				</div>
			</section>

			{/* ═══ Pipeline Process Map Section (New Visual Component) ═══ */}
			<section className="section-padding py-24 border-t border-border-subtle bg-white/20">
				<div
					ref={processTitleRef}
					className="flex justify-between items-baseline mb-12"
				>
					<span className="label-text">Methodology</span>
					<h2 className="section-heading">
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
								<span className="text-2xl font-semibold opacity-30 serif-accent">
									{step.number}
								</span>
								{idx < 3 && (
									<div className="process-line hidden md:block absolute top-[44px] left-[85%] w-[40%] h-px bg-black/[0.08]" />
								)}
							</div>
							<h3 className="text-sm font-semibold mb-3 font-body">
								{step.title}
							</h3>
							<p className="label-text text-xs leading-relaxed">{step.desc}</p>
						</div>
					))}
				</div>
			</section>

			{/* ═══ Capabilities Teaser Section ═══ */}
			<section className="section-padding py-24 border-t border-border-subtle bg-white/10">
				<div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
					<div>
						<span className="label-text">Our Strategy</span>
						<h2 className="text-2xl md:text-3xl font-medium mt-2 mb-6 font-heading">
							Bespoke frontends & robust workflow systems.
						</h2>
						<p className="body-text mb-6">
							We build high-converting websites, booking flows, and custom brand
							designs, backed by lead collection and Stripe integrations that
							keep operational workflows error-free.
						</p>
						<Link
							to="/capabilities"
							className="text-sm font-medium hover:opacity-60 transition-opacity underline font-body"
						>
							(Explore Capabilities) →
						</Link>
					</div>

					<div className="p-8 border border-black/[0.05] rounded-xl bg-white/20 backdrop-blur-sm">
						<span className="serif-accent text-6xl leading-none text-black/15">
							“
						</span>
						<p className="body-text italic -mt-6 mb-4 font-body">
							The Company didn't just rebuild our public site — they automated
							our entire booking and proposal pipeline. We save hours of admin
							work every single week.
						</p>
						<span className="label-text block font-semibold text-foreground">
							Almabase Partner
						</span>
					</div>
				</div>
			</section>

			{/* ═══ Manifesto Teaser Section ═══ */}
			<section
				id="teaser-manifesto"
				className="section-padding py-24 border-t border-border-subtle bg-white/20"
			>
				<div ref={teaserRef} className="max-w-3xl mx-auto text-center">
					<p className="mb-8 stroke-heading stroke-heading-sm text-stroke select-none">
						Manifesto
					</p>
					<p className="body-text-lg text-center mb-8 leading-relaxed">
						We believe that a website should be more than an online brochure. It
						should be the core engine of your business pipeline. We design and
						engineer premium visual surfaces backed by automation.
					</p>
					<Link
						to="/about"
						className="text-sm font-medium hover:opacity-60 transition-opacity underline font-body"
					>
						(Read Our Manifesto) →
					</Link>
				</div>
			</section>

			<div className="bg-white/20 border-y border-border-subtle">
				<CompositionIndex />
			</div>
		</div>
	);
}
