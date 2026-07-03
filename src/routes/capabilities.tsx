import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CapabilitiesEngine } from "@/components/compositions/CapabilitiesEngine";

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
		description:
			"High-end visual interfaces designed with precision. We combine motion layouts, scroll interactions, and customized typographies to engage your prospective clients.",
		deliverables: [
			"Custom React/TypeScript frontends",
			"Tailwind styling architecture",
			"Responsive layout systems",
			"Interactive prototyping",
		],
	},
	{
		title: "Conversion-Focused Landing Pages",
		description:
			"Purpose-built pages engineered to guide visitors toward specific booking, scoping, or contact actions.",
		deliverables: [
			"Scoping calculators",
			"Lead capture forms",
			"SEO & Core Web Vitals optimization",
			"A/B test configurations",
		],
	},
	{
		title: "Brand Systems & Content Structure",
		description:
			"Creating a cohesive design vocabulary (colors, typography, spacing) and organizing content structures that tell a compelling story.",
		deliverables: [
			"Design systems token setup",
			"Headless CMS integration",
			"Asset optimization guide",
			"Structured markdown blogs",
		],
	},
];

const OPERATIONAL_LAYER_DETAILS: ServiceDetail[] = [
	{
		title: "Automated Lead Capture & CRM Sync",
		description:
			"Never lose a lead to copy-paste. We link your web forms directly to CRMs, alerting your team on Slack and creating customer folders instantly.",
		deliverables: [
			"HubSpot/Salesforce API integrations",
			"Slack & email webhook alerts",
			"Google Workspace folder automation",
			"Lead scoring systems",
		],
	},
	{
		title: "Self-Scheduling & Invoice Capture",
		description:
			"Eliminate booking ping-pong. Clients schedule calls, sign agreements, and submit deposits in one unified, automated checkout flow.",
		deliverables: [
			"Stripe payment flow integration",
			"Calendly/Cal.com synchronization",
			"Auto-generated contract trigger",
			"Proposal auto-invoicing",
		],
	},
	{
		title: "Unified Analytics & Dashboards",
		description:
			"Track conversion value, web performance, and client lifecycles in real-time without logging into ten different tools.",
		deliverables: [
			"Custom analytics dashboards",
			"Event tracking mapping",
			"Pipeline health dashboards",
			"Customer journey analytics",
		],
	},
];

function CapabilitiesPage() {
	const mainRef = useRef<HTMLDivElement>(null);
	const titleRef = useRef<HTMLHeadingElement>(null);
	const descRef = useRef<HTMLDivElement>(null);
	const metricRefs = useRef<(HTMLDivElement | null)[]>([]);
	const detailRefs = useRef<(HTMLDivElement | null)[]>([]);

	const [activePublicIndex, setActivePublicIndex] = useState<number | null>(
		null,
	);
	const [activeOperationalIndex, setActiveOperationalIndex] = useState<
		number | null
	>(null);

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

	return (
		<div ref={mainRef} className="relative z-10 pt-28 pb-24 section-padding">
			{/* Page Header */}
			<header className="mb-20">
				<h1
					ref={titleRef}
					className="leading-none mb-6 page-heading"
				>
					<span className="serif-accent">
						Capabilities
					</span>
				</h1>
				<div
					ref={descRef}
					className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl"
				>
					<p className="body-text-lg">
						At The Company, we divide our practice into two essential layers:
						the public surface that speaks to your clients, and the operational
						core that speaks to your bottom line.
					</p>
					<p className="body-text-lg">
						By designing both in lockstep, we transform simple portfolios and
						landing pages into automated engines that qualify, qualify, and
						close business.
					</p>
				</div>
			</header>

			<div className="divider mb-16" />

			{/* Interactive System Architecture Visualizer (Composed capabilities block) */}
			<section className="mb-24">
				<CapabilitiesEngine />
			</section>

			{/* Success Metrics */}
			<section className="mb-24">
				<h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-8 font-body">
					Studio Impact Metrics
				</h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					<div
						ref={(el) => {
							metricRefs.current[0] = el;
						}}
						className="p-8 glass-card"
					>
						<span className="block font-medium mb-2 serif-accent text-4xl md:text-5xl text-foreground">
							+15 hrs
						</span>
						<h3 className="text-sm font-semibold mb-2 font-body">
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
						className="p-8 glass-card"
					>
						<span className="block font-medium mb-2 serif-accent text-4xl md:text-5xl text-foreground">
							+35%
						</span>
						<h3 className="text-sm font-semibold mb-2 font-body">
							Increase in Bookings
						</h3>
						<p className="label-text">
							Frictionless stripe deposit checkouts directly inside scheduler
							landing flows.
						</p>
					</div>

					<div
						ref={(el) => {
							metricRefs.current[2] = el;
						}}
						className="p-8 glass-card"
					>
						<span className="block font-medium mb-2 serif-accent text-4xl md:text-5xl text-foreground">
							100%
						</span>
						<h3 className="text-sm font-semibold mb-2 font-body">
							Reliability on Systems
						</h3>
						<p className="label-text">
							Auto-populated CRM records and Slack alerts with full client
							context.
						</p>
					</div>
				</div>
			</section>

			<div className="divider mb-20" />

			{/* Detailed Capabilities Grid */}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
				{/* Public Layer Section */}
				<div
					ref={(el) => {
						detailRefs.current[0] = el;
					}}
					className="flex flex-col"
				>
					<h2 className="text-2xl font-medium mb-6 flex items-center gap-2 font-heading">
						<span className="serif-accent text-3xl">01</span>
						The Public Layer
					</h2>
					<p className="label-text mb-8 max-w-md">
						We design and build client-facing surfaces. These represent your
						brand and convert users into active prospects.
					</p>

					{/* Accordion List */}
					<div className="flex flex-col gap-4">
						{PUBLIC_LAYER_DETAILS.map((service, index) => {
							const isOpen = activePublicIndex === index;
							return (
								<div
									key={index}
									className="border border-border-subtle bg-white/10 rounded-xl overflow-hidden transition-all duration-300"
								>
									<button
										onClick={() => setActivePublicIndex(isOpen ? null : index)}
										className="w-full text-left p-6 flex justify-between items-center bg-transparent border-none outline-none cursor-pointer"
										type="button"
									>
										<span className="font-medium text-base text-foreground font-body">
											{service.title}
										</span>
										<span
											className={`font-mono text-lg transition-transform duration-300 opacity-50 ${
												isOpen ? "rotate-45" : "rotate-0"
											}`}
										>
											+
										</span>
									</button>

									{isOpen && (
										<div className="px-6 pb-6 pt-2 border-t border-black/[0.02]">
											<p className="body-text mb-4">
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
					<h2 className="text-2xl font-medium mb-6 flex items-center gap-2 font-heading">
						<span className="serif-accent text-3xl">02</span>
						The Operational Layer
					</h2>
					<p className="label-text mb-8 max-w-md">
						We build backend systems that eliminate administrative friction and
						ensure your agency processes scale smoothly.
					</p>

					{/* Accordion List */}
					<div className="flex flex-col gap-4">
						{OPERATIONAL_LAYER_DETAILS.map((service, index) => {
							const isOpen = activeOperationalIndex === index;
							return (
								<div
									key={index}
									className="border border-border-subtle bg-white/10 rounded-xl overflow-hidden transition-all duration-300"
								>
									<button
										onClick={() =>
											setActiveOperationalIndex(isOpen ? null : index)
										}
										className="w-full text-left p-6 flex justify-between items-center bg-transparent border-none outline-none cursor-pointer"
										type="button"
									>
										<span className="font-medium text-base text-foreground font-body">
											{service.title}
										</span>
										<span
											className={`font-mono text-lg transition-transform duration-300 opacity-50 ${
												isOpen ? "rotate-45" : "rotate-0"
											}`}
										>
											+
										</span>
									</button>

									{isOpen && (
										<div className="px-6 pb-6 pt-2 border-t border-black/[0.02]">
											<p className="body-text mb-4">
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
