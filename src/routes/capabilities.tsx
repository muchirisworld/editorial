import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/capabilities")({
	component: CapabilitiesPage,
});

interface ServiceDetail {
	title: string;
	description: string;
	deliverables: string[];
}

const PUBLIC_LAYER_DETAILS: ServiceDetail[] = [
	{
		title: "Premium Web & Mobile UI",
		description: "High-end visual interfaces designed with precision. We combine motion layouts, scroll interactions, and customized typographies to engage your prospective clients.",
		deliverables: ["Custom React/TypeScript frontends", "Tailwind styling architecture", "Responsive layout systems", "Interactive prototyping"],
	},
	{
		title: "Conversion-Focused Landing Pages",
		description: "Purpose-built pages engineered to guide visitors toward specific booking, scoping, or contact actions.",
		deliverables: ["Scoping calculators", "Lead capture forms", "SEO & Core Web Vitals optimization", "A/B test configurations"],
	},
	{
		title: "Brand Systems & Content Structure",
		description: "Creating a cohesive design vocabulary (colors, typography, spacing) and organizing content structures that tell a compelling story.",
		deliverables: ["Design systems token setup", "Headless CMS integration", "Asset optimization guide", "Structured markdown blogs"],
	},
];

const OPERATIONAL_LAYER_DETAILS: ServiceDetail[] = [
	{
		title: "Automated Lead Capture & CRM Sync",
		description: "Never lose a lead to copy-paste. We link your web forms directly to CRMs, alerting your team on Slack and creating customer folders instantly.",
		deliverables: ["HubSpot/Salesforce API integrations", "Slack & email webhook alerts", "Google Workspace folder automation", "Lead scoring systems"],
	},
	{
		title: "Self-Scheduling & Invoice Capture",
		description: "Eliminate booking ping-pong. Clients schedule calls, sign agreements, and submit deposits in one unified, automated checkout flow.",
		deliverables: ["Stripe payment flow integration", "Calendly/Cal.com synchronization", "Auto-generated contract trigger", "Proposal auto-invoicing"],
	},
	{
		title: "Unified Analytics & Dashboards",
		description: "Track conversion value, web performance, and client lifecycles in real-time without logging into ten different tools.",
		deliverables: ["Custom analytics dashboards", "Event tracking mapping", "Pipeline health dashboards", "Customer journey analytics"],
	},
];

type FlowTrigger = "booking" | "proposal" | "contract";

function CapabilitiesPage() {
	const mainRef = useRef<HTMLDivElement>(null);
	const titleRef = useRef<HTMLHeadingElement>(null);
	const descRef = useRef<HTMLDivElement>(null);
	const metricRefs = useRef<(HTMLDivElement | null)[]>([]);
	const detailRefs = useRef<(HTMLDivElement | null)[]>([]);

	const [activePublicIndex, setActivePublicIndex] = useState<number | null>(null);
	const [activeOperationalIndex, setActiveOperationalIndex] = useState<number | null>(null);

	// Interactive System Architecture Visualizer State
	const [activeTrigger, setActiveTrigger] = useState<FlowTrigger>("booking");
	const dotRef1 = useRef<HTMLDivElement>(null);
	const dotRef2 = useRef<HTMLDivElement>(null);
	const dotRef3 = useRef<HTMLDivElement>(null);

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
			if (descRef.current) {
				gsap.from(descRef.current.children, {
					y: 30,
					opacity: 0,
					duration: 0.8,
					stagger: 0.1,
					ease: "power2.out",
					delay: 0.3,
				});
			}

			/* Metric cards animation */
			metricRefs.current.forEach((el) => {
				if (!el) return;
				gsap.from(el, {
					y: 40,
					opacity: 0,
					duration: 0.8,
					ease: "power2.out",
					scrollTrigger: {
						trigger: el,
						start: "top 88%",
					},
				});
			});

			/* Service columns animation */
			detailRefs.current.forEach((el) => {
				if (!el) return;
				gsap.from(el, {
					y: 50,
					opacity: 0,
					duration: 0.8,
					ease: "power2.out",
					scrollTrigger: {
						trigger: el,
						start: "top 85%",
					},
				});
			});
		}, mainRef);

		return () => ctx.revert();
	}, []);

	// Run GSAP trigger flow animation when active trigger changes
	useEffect(() => {
		const dots = [dotRef1.current, dotRef2.current, dotRef3.current];
		gsap.killTweensOf(dots);

		// Reset dots
		gsap.set(dots, { scale: 0, opacity: 0, xPercent: -50, yPercent: -50, left: "10%", top: "50%" });

		// Animate sequential flow through the system architecture
		const tl = gsap.timeline();
		tl.to(dotRef1.current, { scale: 1.5, opacity: 1, duration: 0.3 })
			.to(dotRef1.current, { left: "45%", duration: 0.8, ease: "power1.inOut" })
			.to(dotRef1.current, { scale: 0, opacity: 0, duration: 0.2 })
			.set(dotRef2.current, { left: "45%", scale: 1.5, opacity: 1 })
			.to(dotRef2.current, {
				left: "80%",
				top: activeTrigger === "booking" ? "25%" : activeTrigger === "proposal" ? "50%" : "75%",
				duration: 0.8,
				ease: "power1.inOut",
			})
			.to(dotRef2.current, { scale: 0, opacity: 0, duration: 0.2 })
			.set(dotRef3.current, {
				left: "80%",
				top: activeTrigger === "booking" ? "25%" : activeTrigger === "proposal" ? "50%" : "75%",
				scale: 1.5,
				opacity: 1,
			})
			.to(dotRef3.current, { scale: 2.5, opacity: 0, duration: 0.4 });
	}, [activeTrigger]);

	return (
		<div ref={mainRef} className="relative z-10 pt-28 pb-24 section-padding">
			{/* Page Header */}
			<header className="mb-20">
				<h1
					ref={titleRef}
					className="leading-none mb-6 font-heading font-semibold"
					style={{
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
						Capabilities
					</span>
				</h1>
				<div
					ref={descRef}
					className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl"
				>
					<p className="body-text" style={{ fontSize: "16px", lineHeight: 1.6 }}>
						At The Company, we divide our practice into two essential layers: the public surface that speaks to your clients, and the operational core that speaks to your bottom line.
					</p>
					<p className="body-text" style={{ fontSize: "16px", lineHeight: 1.6 }}>
						By designing both in lockstep, we transform simple portfolios and landing pages into automated engines that capture, qualify, and close business.
					</p>
				</div>
			</header>

			<div
				className="w-full h-px mb-16"
				style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
			/>

			{/* Interactive System Architecture Visualizer (New Component) */}
			<section className="mb-24 p-6 md:p-8 border border-black/[0.05] rounded-xl bg-white/30 backdrop-blur-sm">
				<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
					<div>
						<span className="label-text">System Visualizer</span>
						<h2 className="text-xl font-medium mt-1" style={{ fontFamily: "var(--font-heading)" }}>
							Operational Flow Map
						</h2>
					</div>
					<div className="flex flex-wrap gap-2">
						<button
							onClick={() => setActiveTrigger("booking")}
							className={`px-4 py-2 text-xs rounded-full border transition-all cursor-pointer bg-transparent ${
								activeTrigger === "booking"
									? "border-black font-semibold"
									: "border-black/[0.08] hover:border-black/30"
							}`}
							style={{ fontFamily: "var(--font-body)" }}
							type="button"
						>
							(Visitor Books Call)
						</button>
						<button
							onClick={() => setActiveTrigger("proposal")}
							className={`px-4 py-2 text-xs rounded-full border transition-all cursor-pointer bg-transparent ${
								activeTrigger === "proposal"
									? "border-black font-semibold"
									: "border-black/[0.08] hover:border-black/30"
							}`}
							style={{ fontFamily: "var(--font-body)" }}
							type="button"
						>
							(Proposal Created)
						</button>
						<button
							onClick={() => setActiveTrigger("contract")}
							className={`px-4 py-2 text-xs rounded-full border transition-all cursor-pointer bg-transparent ${
								activeTrigger === "contract"
									? "border-black font-semibold"
									: "border-black/[0.08] hover:border-black/30"
							}`}
							style={{ fontFamily: "var(--font-body)" }}
							type="button"
						>
							(Contract Signed)
						</button>
					</div>
				</div>

				{/* Visual Flow Canvas */}
				<div className="relative h-64 md:h-80 border border-black/[0.05] bg-black/[0.02] rounded-lg overflow-hidden flex items-center justify-between px-6 md:px-12 select-none">
					{/* Animated Dot Flow Elements */}
					<div
						ref={dotRef1}
						className="absolute w-3 h-3 rounded-full bg-emerald-500 pointer-events-none scale-0 opacity-0"
					/>
					<div
						ref={dotRef2}
						className="absolute w-3 h-3 rounded-full bg-emerald-500 pointer-events-none scale-0 opacity-0"
					/>
					<div
						ref={dotRef3}
						className="absolute w-3 h-3 rounded-full bg-emerald-400 pointer-events-none scale-0 opacity-0"
					/>

					{/* Column 1: Trigger Source */}
					<div className="w-[20%] text-center p-4 border border-black/[0.05] rounded bg-white relative z-10 shadow-sm">
						<span className="text-[10px] uppercase font-bold tracking-wider opacity-40 block mb-1">
							Trigger
						</span>
						<span className="text-xs font-semibold font-body block truncate">
							{activeTrigger === "booking"
								? "Booking Submited"
								: activeTrigger === "proposal"
									? "Scope Selected"
									: "Sign capture"}
						</span>
					</div>

					{/* Connection Lines (GSAP path representation) */}
					<div className="absolute inset-0 pointer-events-none flex items-center justify-between px-6 md:px-12">
						<div className="w-[30%] h-px bg-black/[0.08] ml-[20%]" />
						<div className="w-[30%] h-px bg-black/[0.08] mr-[20%] relative">
							{/* Split connection routes */}
							<div
								className="absolute right-0 h-[100px] w-px bg-black/[0.08] origin-bottom"
								style={{ bottom: "0%" }}
							/>
							<div
								className="absolute right-0 h-[100px] w-px bg-black/[0.08] origin-top"
								style={{ top: "0%" }}
							/>
						</div>
					</div>

					{/* Column 2: Public Layer */}
					<div className="w-[25%] text-center p-4 border border-black/[0.05] rounded bg-white relative z-10 shadow-sm">
						<span className="text-[10px] uppercase font-bold tracking-wider opacity-40 block mb-1">
							Public Layer
						</span>
						<span className="text-xs font-semibold font-body block">
							{activeTrigger === "booking"
								? "Cal.com flow"
								: activeTrigger === "proposal"
									? "Pricing Config"
									: "Signature Interface"}
						</span>
					</div>

					{/* Column 3: Operational Pipeline Targets */}
					<div className="w-[25%] flex flex-col gap-3 relative z-10">
						<div
							className={`p-3 border rounded text-center transition-all ${
								activeTrigger === "booking"
									? "border-emerald-500 bg-emerald-500/[0.02] shadow-sm font-semibold"
									: "border-black/[0.05] bg-white opacity-40"
							}`}
						>
							<span className="text-[10px] block font-body">CRM Contacts</span>
						</div>
						<div
							className={`p-3 border rounded text-center transition-all ${
								activeTrigger === "proposal"
									? "border-emerald-500 bg-emerald-500/[0.02] shadow-sm font-semibold"
									: "border-black/[0.05] bg-white opacity-40"
							}`}
						>
							<span className="text-[10px] block font-body">Stripe deposit</span>
						</div>
						<div
							className={`p-3 border rounded text-center transition-all ${
								activeTrigger === "contract"
									? "border-emerald-500 bg-emerald-500/[0.02] shadow-sm font-semibold"
									: "border-black/[0.05] bg-white opacity-40"
							}`}
						>
							<span className="text-[10px] block font-body">Slack & Drive Folders</span>
						</div>
					</div>
				</div>
			</section>

			{/* Success Metrics */}
			<section className="mb-24">
				<h2
					className="text-xs uppercase tracking-widest text-muted-foreground mb-8 font-body"
				>
					Studio Impact Metrics
				</h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					<div
						ref={(el) => {
							metricRefs.current[0] = el;
						}}
						className="p-8 border border-black/[0.05] rounded-xl bg-white/20"
					>
						<span
							className="block font-medium mb-2 font-serif italic text-4xl md:text-5xl text-[#181818]"
						>
							+15 hrs
						</span>
						<h3
							className="text-sm font-semibold mb-2 font-body"
						>
							Saved Weekly per Consultant
						</h3>
						<p className="label-text">
							Eliminating manual proposal creation and booking ping-pong.
						</p>
					</div>

					<div
						ref={(el) => {
							metricRefs.current[1] = el;
						}}
						className="p-8 border border-black/[0.05] rounded-xl bg-white/20"
					>
						<span
							className="block font-medium mb-2 font-serif italic text-4xl md:text-5xl text-[#181818]"
						>
							+35%
						</span>
						<h3
							className="text-sm font-semibold mb-2 font-body"
						>
							Increase in Bookings
						</h3>
						<p className="label-text">
							Frictionless stripe deposit checkouts directly inside scheduler landing flows.
						</p>
					</div>

					<div
						ref={(el) => {
							metricRefs.current[2] = el;
						}}
						className="p-8 border border-black/[0.05] rounded-xl bg-white/20"
					>
						<span
							className="block font-medium mb-2 font-serif italic text-4xl md:text-5xl text-[#181818]"
						>
							100%
						</span>
						<h3
							className="text-sm font-semibold mb-2 font-body"
						>
							Reliability on Systems
						</h3>
						<p className="label-text">
							Auto-populated CRM records and Slack alerts with full client context.
						</p>
					</div>
				</div>
			</section>

			<div
				className="w-full h-px mb-20"
				style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
			/>

			{/* Detailed Capabilities Grid */}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
				{/* Public Layer Section */}
				<div
					ref={(el) => {
						detailRefs.current[0] = el;
					}}
					className="flex flex-col"
				>
					<h2
						className="text-2xl font-medium mb-6 flex items-center gap-2 font-heading"
					>
						<span
							className="font-serif italic text-3xl"
						>
							01
						</span>
						The Public Layer
					</h2>
					<p className="label-text mb-8 max-w-md">
						We design and build client-facing surfaces. These represent your brand and convert users into active prospects.
					</p>

					{/* Accordion List */}
					<div className="flex flex-col gap-4">
						{PUBLIC_LAYER_DETAILS.map((service, index) => {
							const isOpen = activePublicIndex === index;
							return (
								<div
									key={index}
									className="border border-black/[0.05] rounded-xl bg-white/10 overflow-hidden transition-all duration-300"
								>
									<button
										onClick={() =>
											setActivePublicIndex(isOpen ? null : index)
										}
										className="w-full text-left p-6 flex justify-between items-center bg-transparent border-none outline-none cursor-pointer"
										type="button"
									>
										<span
											className="font-medium text-base text-[#181818] font-body"
										>
											{service.title}
										</span>
										<span
											className="font-mono text-lg transition-transform duration-300"
											style={{
												transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
												opacity: 0.5,
											}}
										>
											+
										</span>
									</button>

									{isOpen && (
										<div className="px-6 pb-6 pt-2 border-t border-black/[0.02]">
											<p className="body-text mb-4" style={{ fontSize: "14px" }}>
												{service.description}
											</p>
											<div className="flex flex-wrap gap-2 mt-4">
												{service.deliverables.map((item, idx) => (
													<span
														key={idx}
														className="text-xs bg-black/[0.04] text-muted-foreground px-3 py-1.5 rounded-full font-body"
													>
														{item}
													</span>
												))}
											</div>
										</div>
									)}
								</div>
							);
						})}
					</div>
				</div>

				{/* Operational Layer Section */}
				<div
					ref={(el) => {
						detailRefs.current[1] = el;
					}}
					className="flex flex-col"
				>
					<h2
						className="text-2xl font-medium mb-6 flex items-center gap-2 font-heading"
					>
						<span
							className="font-serif italic text-3xl"
						>
							02
						</span>
						The Operational Layer
					</h2>
					<p className="label-text mb-8 max-w-md">
						We build backend systems that eliminate administrative friction and ensure your agency processes scale smoothly.
					</p>

					{/* Accordion List */}
					<div className="flex flex-col gap-4">
						{OPERATIONAL_LAYER_DETAILS.map((service, index) => {
							const isOpen = activeOperationalIndex === index;
							return (
								<div
									key={index}
									className="border border-black/[0.05] rounded-xl bg-white/10 overflow-hidden transition-all duration-300"
								>
									<button
										onClick={() =>
											setActiveOperationalIndex(isOpen ? null : index)
										}
										className="w-full text-left p-6 flex justify-between items-center bg-transparent border-none outline-none cursor-pointer"
										type="button"
									>
										<span
											className="font-medium text-base text-[#181818] font-body"
										>
											{service.title}
										</span>
										<span
											className="font-mono text-lg transition-transform duration-300"
											style={{
												transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
												opacity: 0.5,
											}}
										>
											+
										</span>
									</button>

									{isOpen && (
										<div className="px-6 pb-6 pt-2 border-t border-black/[0.02]">
											<p className="body-text mb-4" style={{ fontSize: "14px" }}>
												{service.description}
											</p>
											<div className="flex flex-wrap gap-2 mt-4">
												{service.deliverables.map((item, idx) => (
													<span
														key={idx}
														className="text-xs bg-black/[0.04] text-muted-foreground px-3 py-1.5 rounded-full font-body"
													>
														{item}
													</span>
												))}
											</div>
										</div>
									)}
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</div>
	);
}
