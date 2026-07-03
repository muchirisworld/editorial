import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { NarrativePulse } from "@/components/compositions/NarrativePulse";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/about")({ component: AboutPage });

type LoopStage = "design" | "prototype" | "engineering";

const LOOP_STAGE_DETAILS = {
	design: {
		title: "Interface Design",
		desc: "Framer and Figma systems specifying color variables, scale tokens, responsive grids, and visual layouts.",
	},
	prototype: {
		title: "Interactive Prototyping",
		desc: "Connecting designs directly with motion scripts and scroll parameters, avoiding static handoff files.",
	},
	engineering: {
		title: "Systems Engineering",
		desc: "Fusing clean React code with Stripe checkout flows, Cal.com scheduling APIs, and CRM synchronizers.",
	},
};

function AboutPage() {
	const mainRef = useRef<HTMLDivElement>(null);
	const titleRef = useRef<HTMLHeadingElement>(null);
	const bodyRef = useRef<HTMLDivElement>(null);
	const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

	// Interactive Loop State
	const [activeStage, setActiveStage] = useState<LoopStage>("design");
	const spinnerDotRef = useRef<HTMLDivElement>(null);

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
			if (bodyRef.current) {
				gsap.from(bodyRef.current.children, {
					y: 30,
					opacity: 0,
					duration: 0.8,
					stagger: 0.1,
					ease: "power2.out",
					delay: 0.3,
				});
			}

			/* Blocks entrance on scroll */
			blockRefs.current.forEach((el) => {
				if (!el) return;
				gsap.from(el.children, {
					y: 40,
					opacity: 0,
					duration: 0.8,
					stagger: 0.12,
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

	// Rotate spinner dot on loop stage change
	useEffect(() => {
		const dot = spinnerDotRef.current;
		if (!dot) return;

		let targetAngle = 0;
		if (activeStage === "design") targetAngle = 0;
		else if (activeStage === "prototype") targetAngle = 120;
		else targetAngle = 240;

		gsap.to(dot, {
			rotation: targetAngle,
			transformOrigin: "center center",
			duration: 0.8,
			ease: "power2.inOut",
		});
	}, [activeStage]);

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
						Our
					</span>
					<span className="ml-4">Manifesto</span>
				</h1>

				<div
					ref={bodyRef}
					className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl"
				>
					<p
						className="body-text"
						style={{ fontSize: "16px", lineHeight: 1.6 }}
					>
						The Company was founded on a simple realization: most businesses
						don't just need a prettier website; they need operational leverage.
					</p>
					<p
						className="body-text"
						style={{ fontSize: "16px", lineHeight: 1.6 }}
					>
						We bridge the gap between design craft and system engineering,
						creating cohesive platforms that look premium and work autonomously.
					</p>
				</div>
			</header>

			<div
				className="w-full h-px mb-16"
				style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
			/>

			{/* Interactive Loop Component (New Component to resolve text-heaviness) */}
			<section className="mb-24 p-6 md:p-8 border border-black/[0.05] rounded-xl bg-white/30 backdrop-blur-sm">
				<div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
					<div>
						<span className="label-text">Execution Cycle</span>
						<h2
							className="text-xl font-medium mt-1"
							style={{ fontFamily: "var(--font-heading)" }}
						>
							The Continuous Loop
						</h2>
					</div>
					<div className="flex gap-2">
						<button
							onClick={() => setActiveStage("design")}
							className={`px-4 py-2 text-xs rounded-full border transition-all cursor-pointer bg-transparent ${
								activeStage === "design"
									? "border-black font-semibold"
									: "border-black/[0.08] hover:border-black/30"
							}`}
							style={{ fontFamily: "var(--font-body)" }}
							type="button"
						>
							(01. Design)
						</button>
						<button
							onClick={() => setActiveStage("prototype")}
							className={`px-4 py-2 text-xs rounded-full border transition-all cursor-pointer bg-transparent ${
								activeStage === "prototype"
									? "border-black font-semibold"
									: "border-black/[0.08] hover:border-black/30"
							}`}
							style={{ fontFamily: "var(--font-body)" }}
							type="button"
						>
							(02. Prototype)
						</button>
						<button
							onClick={() => setActiveStage("engineering")}
							className={`px-4 py-2 text-xs rounded-full border transition-all cursor-pointer bg-transparent ${
								activeStage === "engineering"
									? "border-black font-semibold"
									: "border-black/[0.08] hover:border-black/30"
							}`}
							style={{ fontFamily: "var(--font-body)" }}
							type="button"
						>
							(03. Engineering)
						</button>
					</div>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
					{/* Loop Spinner Graphics */}
					<div className="relative flex justify-center items-center h-64 select-none">
						{/* Background circular guide line */}
						<div className="absolute w-44 h-44 rounded-full border border-black/[0.05]" />

						{/* Interactive Spinner Pointer */}
						<div
							ref={spinnerDotRef}
							className="absolute w-48 h-48 flex justify-center items-start pointer-events-none"
						>
							<div className="w-4 h-4 rounded-full bg-emerald-500 shadow-sm" />
						</div>

						{/* Loop Nodes */}
						<div className="absolute top-[35px] text-xs font-semibold uppercase tracking-wider font-body text-center bg-white border border-black/[0.06] px-3 py-1.5 rounded shadow-sm">
							Design
						</div>
						<div className="absolute bottom-[28px] left-[25%] text-xs font-semibold uppercase tracking-wider font-body text-center bg-white border border-black/[0.06] px-3 py-1.5 rounded shadow-sm">
							Prototype
						</div>
						<div className="absolute bottom-[28px] right-[25%] text-xs font-semibold uppercase tracking-wider font-body text-center bg-white border border-black/[0.06] px-3 py-1.5 rounded shadow-sm">
							Build
						</div>
					</div>

					{/* Active Details Description */}
					<div className="p-6 border border-black/[0.04] bg-white/40 rounded-xl">
						<h3
							className="text-lg font-medium mb-3 flex items-center gap-2"
							style={{ fontFamily: "var(--font-heading)" }}
						>
							<span
								className="font-serif italic text-2xl"
								style={{ color: "rgba(0,0,0,0.2)" }}
							>
								{activeStage === "design"
									? "01"
									: activeStage === "prototype"
										? "02"
										: "03"}
							</span>
							{LOOP_STAGE_DETAILS[activeStage].title}
						</h3>
						<p className="label-text leading-relaxed">
							{LOOP_STAGE_DETAILS[activeStage].desc}
						</p>
					</div>
				</div>
			</section>

			{/* Composed social proof and culture grid composition */}
			<section className="mb-28">
				<NarrativePulse />
			</section>

			<div
				className="w-full h-px mb-20"
				style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
			/>

			{/* Core Beliefs / Split Sections */}
			<div className="flex flex-col gap-24">
				{/* Belief 1 */}
				<div
					ref={(el) => {
						blockRefs.current[0] = el;
					}}
					className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start"
				>
					<div>
						<h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-body">
							Belief 01
						</h2>
						<h3
							className="text-2xl font-medium mb-6 font-heading"
							style={{
								lineHeight: 1.2,
								letterSpacing: "-0.02em",
							}}
						>
							Taste is a functional requirement.
						</h3>
						<p className="body-text" style={{ lineHeight: 1.7 }}>
							Your public interface is the digital embodiment of your
							reputation. When a website utilizes high-end typography, refined
							color tokens, and deliberate animations, it commands authority and
							instills trust before a single word of sales copy is read.
						</p>
					</div>

					<div className="relative overflow-hidden rounded-lg aspect-[4/3] bg-[#e5e5e5]">
						<img
							src="https://framerusercontent.com/images/RskGZ8KzPHa6mSiQWTwdknvy5Ok.jpg"
							alt="Refined Design Detail"
							className="w-full h-full object-cover"
						/>
					</div>
				</div>

				<div
					className="w-full h-px"
					style={{ backgroundColor: "rgba(0,0,0,0.06)" }}
				/>

				{/* Belief 2 */}
				<div
					ref={(el) => {
						blockRefs.current[1] = el;
					}}
					className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start"
				>
					<div className="md:order-2">
						<h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-body">
							Belief 02
						</h2>
						<h3
							className="text-2xl font-medium mb-6 font-heading"
							style={{
								lineHeight: 1.2,
								letterSpacing: "-0.02em",
							}}
						>
							Design and engineering must live together.
						</h3>
						<p className="body-text" style={{ lineHeight: 1.7 }}>
							Separating visual design from backend engineering creates broken
							user journeys. We build our public React components in tight
							coordination with databases, calendars, and stripe webhook
							triggers, ensuring every step of the client interaction is
							cohesive and error-free.
						</p>
					</div>

					<div className="relative overflow-hidden rounded-lg aspect-[4/3] bg-[#e5e5e5] md:order-1">
						<img
							src="https://framerusercontent.com/images/sWMyVYc484NZIMEFt8UcJyUZo.png"
							alt="Design System Grid System"
							className="w-full h-full object-cover"
						/>
					</div>
				</div>

				<div
					className="w-full h-px"
					style={{ backgroundColor: "rgba(0,0,0,0.06)" }}
				/>

				{/* Belief 3 */}
				<div
					ref={(el) => {
						blockRefs.current[2] = el;
					}}
					className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start"
				>
					<div>
						<h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-body">
							Belief 03
						</h2>
						<h3
							className="text-2xl font-medium mb-6 font-heading"
							style={{
								lineHeight: 1.2,
								letterSpacing: "-0.02em",
							}}
						>
							Eliminate administrative friction.
						</h3>
						<p className="body-text" style={{ lineHeight: 1.7 }}>
							Service businesses lose significant momentum to manual admin tasks
							— chasing unpaid invoices, copying data into CRMs, and emailing
							schedules. We construct hidden operational layers that automate
							triggers and files, letting you spend your focus exclusively on
							what you do best.
						</p>
					</div>

					<div className="relative overflow-hidden rounded-lg aspect-[4/3] bg-[#e5e5e5]">
						<img
							src="https://framerusercontent.com/images/iIfvBX8XDhZxf9izUCM49bszTKc.png"
							alt="Automated Systems Visualized"
							className="w-full h-full object-cover"
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
